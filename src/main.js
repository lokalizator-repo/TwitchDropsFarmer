const { app, BrowserWindow, session, ipcMain, Tray, Menu, nativeImage, shell, safeStorage, Notification, dialog } = require('electron')
const { createFileLogger } = require('./file-logger')
const path = require('node:path')
const fs = require('fs')
const { fileURLToPath } = require('node:url')

const TwitchWebSocketManager = require('./websocket-manager')
const GraphQLManager = require('./gql-manager')
const DiscordRPCManager = require('./discord-rpc-manager')
const { isAllowedExternalUrl, isTwitchLoginUrl } = require('./url-policy')
const { parseSelftestArgs, createSelftest } = require('./selftest')
const { classifyResponse } = GraphQLManager

const TWITCH_WEB_CLIENT_ID = 'kimne78kx3ncx6brgo4mv6wki5h1ko';

// --selftest: run the farm for a while and write a report (see selftest.js)
const selftestOpts = parseSelftestArgs(process.argv);
let selftest = null;

// ---- Log file (userData/logs/app.log, rotated): everything the main process and the UI log
let fileLog = null;
function initFileLog() {
  fileLog = createFileLogger(require('path').join(app.getPath('userData'), 'logs'));
  for (const level of ['log', 'warn', 'error']) {
    const orig = console[level].bind(console);
    console[level] = (...args) => {
      orig(...args);
      fileLog.write(level === 'log' ? 'main' : level, args.map(a => (a instanceof Error ? a.stack : typeof a === 'string' ? a : JSON.stringify(a))).join(' ').substring(0, 2000));
    };
  }
}

process.on('uncaughtException', (err) => {
  console.error('Core: Uncaught Exception:', err);
});

process.on('unhandledRejection', (reason) => {
  console.error('Core: Unhandled Rejection:', reason);
});

// Every renderer (main window and the hidden twitch.tv windows) runs in the Chromium sandbox.
app.enableSandbox();

// Basic optimization flags
app.commandLine.appendSwitch('disable-extensions');
app.commandLine.appendSwitch('js-flags', '--max-old-space-size=256');
app.commandLine.appendSwitch('disable-webgl');
app.commandLine.appendSwitch('disable-webgl2');
app.commandLine.appendSwitch('enable-unsafe-swiftshader');
app.commandLine.appendSwitch('log-level', '3'); // Show only fatal errors to keep console clean

// Managers
const gql = new GraphQLManager();
const wsManager = new TwitchWebSocketManager();
const rpc = new DiscordRPCManager('1513780136728596640');

// Inventory cache (per account, dropped after any claim)
// Minutes arrive live over PubSub and DropCurrentSession, so while PubSub is up the full
// inventory is needed far less often. Claims and finished drops invalidate the cache anyway.
const INVENTORY_TTL_MS = 20000;
const INVENTORY_TTL_LIVE_MS = 90000;
function inventoryTtl() {
  const st = wsManager.getStatus();
  return st.connected && st.subscribed ? INVENTORY_TTL_LIVE_MS : INVENTORY_TTL_MS;
}
let inventoryCache = { key: null, data: null, timestamp: 0 };
// The campaign list changes a few times a day; progress of the farmed campaign comes live.
const CAMPAIGNS_TTL_MS = 3 * 60 * 1000;
let campaignsCache = { key: null, data: null, timestamp: 0 };
function invalidateInventoryCache() {
  inventoryCache = { key: null, data: null, timestamp: 0 };
  campaignsCache = { key: null, data: null, timestamp: 0 };
}

let mainWindow;
let tray = null;
let isQuitting = false;

// ============================================================
// Single instance: a second copy would farm and claim in parallel
// ============================================================
const gotSingleInstanceLock = app.requestSingleInstanceLock();
if (!gotSingleInstanceLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.show();
      mainWindow.focus();
    }
  });
}

app.on('before-quit', () => {
  isQuitting = true;
});

// ============================================================
// External links: only https Twitch / GitHub pages
// ============================================================
function openExternalSafe(url) {
  if (isAllowedExternalUrl(url)) {
    shell.openExternal(url);
    return true;
  }
  console.warn('[Security] Blocked opening external URL:', String(url).substring(0, 200));
  return false;
}

ipcMain.on('open-external', (event, url) => {
  openExternalSafe(url);
});

/** Hidden twitch.tv windows must not spawn popups. */
function lockDownTwitchWindow(win) {
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
}

const twitchWindowPreferences = {
  backgroundThrottling: false,
  sandbox: true,
  contextIsolation: true,
  nodeIntegration: false
};

/**
 * Build standard Twitch GQL headers including optional Integrity and Device-Id
 */
function buildHeaders(tokens) {
  tokens = tokens || {};
  const headers = {
    'Client-Id': tokens.clientId || TWITCH_WEB_CLIENT_ID,
    'Content-Type': 'application/json'
  };
  if (tokens.auth) headers['Authorization'] = tokens.auth;
  if (tokens.integrity) headers['Client-Integrity'] = tokens.integrity;
  if (tokens.deviceId) {
    headers['Device-Id'] = tokens.deviceId;
    headers['X-Device-Id'] = tokens.deviceId;
  }
  return headers;
}

function sendToMain(channel, payload) {
  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.webContents.send(channel, payload);
  }
}

function createTray() {
  const iconPath = path.join(__dirname, '../assets/icon.png');
  let icon;
  if (fs.existsSync(iconPath)) {
    icon = nativeImage.createFromPath(iconPath);
  } else {
    icon = nativeImage.createFromDataURL('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAMUlEQVQ4T2NkoBAwUqifAWowf//+P8MIGEQUvH/fGEYDGBkhY0ZDYDBR8P99Y7CHAACOWSAFAgsPhQAAAABJRU5ErkJggg==');
  }

  tray = new Tray(icon);
  const contextMenu = Menu.buildFromTemplate([
    { label: 'Show App', click: () => mainWindow && mainWindow.show() },
    { type: 'separator' },
    {
      label: 'Quit', click: () => {
        isQuitting = true;
        app.quit();
      }
    }
  ]);

  tray.setToolTip('Twitch Drops Farmer');
  tray.setContextMenu(contextMenu);

  tray.on('click', () => {
    if (!mainWindow) return;
    mainWindow.isVisible() ? mainWindow.hide() : mainWindow.show();
  });
}

// Progress of the reward being farmed on the app's taskbar button; -1 removes it
ipcMain.on('taskbar-progress', (event, value) => {
  if (!mainWindow || mainWindow.isDestroyed()) return;
  const v = Number(value);
  if (!Number.isFinite(v) || v < 0) mainWindow.setProgressBar(-1);
  else mainWindow.setProgressBar(Math.min(1, v), { mode: 'normal' });
});

ipcMain.on('update-tray-tooltip', (event, text) => {
  if (tray) {
    tray.setToolTip(`Twitch Drops Farmer\n${String(text || '').substring(0, 100)}`);
  }
});

ipcMain.on('minimize-to-tray', () => {
  if (mainWindow) {
    mainWindow.hide();
  }
});

const configPath = path.join(app.getPath('userData'), 'app-config.json');

function loadConfig() {
  try {
    if (fs.existsSync(configPath)) {
      return JSON.parse(fs.readFileSync(configPath, 'utf8'));
    }
  } catch (e) { /* ignore broken config */ }
  return {};
}

function saveConfig(cfg) {
  try {
    const existing = loadConfig();
    fs.writeFileSync(configPath, JSON.stringify({ ...existing, ...cfg }), 'utf8');
  } catch (e) { /* ignore */ }
}

ipcMain.handle('get-auto-launch', () => {
  try {
    const settings = app.getLoginItemSettings();
    const config = loadConfig();
    return {
      autoLaunchEnabled: typeof config.autoLaunchEnabled === 'boolean' ? config.autoLaunchEnabled : settings.openAtLogin,
      autoLaunchHidden: typeof config.autoLaunchHidden === 'boolean' ? config.autoLaunchHidden : settings.openAsHidden,
      autoStartFarm: typeof config.autoStartFarm === 'boolean' ? config.autoStartFarm : false,
      autoStartFarmMode: config.autoStartFarmMode || 'priority'
    };
  } catch (e) {
    return { autoLaunchEnabled: false, autoLaunchHidden: false, autoStartFarm: false, autoStartFarmMode: 'priority' };
  }
});

ipcMain.handle('set-auto-launch', (event, cfg) => {
  try {
    cfg = cfg || {};
    saveConfig({
      autoLaunchEnabled: !!cfg.autoLaunchEnabled,
      autoLaunchHidden: !!cfg.autoLaunchHidden,
      autoStartFarm: !!cfg.autoStartFarm,
      autoStartFarmMode: cfg.autoStartFarmMode === 'global' ? 'global' : 'priority'
    });

    const opts = {
      openAtLogin: !!cfg.autoLaunchEnabled,
      openAsHidden: !!cfg.autoLaunchHidden
    };
    if (!app.isPackaged) {
      opts.path = process.execPath;
      opts.args = [path.resolve(process.argv[1])];
      if (cfg.autoLaunchHidden) opts.args.push('--hidden');
    } else {
      // The portable build runs from a temp folder: register the real .exe instead.
      if (process.env.PORTABLE_EXECUTABLE_FILE) opts.path = process.env.PORTABLE_EXECUTABLE_FILE;
      opts.args = cfg.autoLaunchHidden ? ['--hidden'] : [];
    }
    app.setLoginItemSettings(opts);
    return { success: true };
  } catch (e) {
    console.error('Error setting auto launch settings:', e);
    return { success: false, error: e.message };
  }
});

// ============================================================
// Token storage (encrypted with the OS key store via safeStorage)
// ============================================================
const tokenStorePath = path.join(app.getPath('userData'), 'auth-tokens.json');

function sanitizeTokens(tokens) {
  if (!tokens || typeof tokens !== 'object') return null;
  const pick = (v) => (typeof v === 'string' ? v.substring(0, 4096) : '');
  return {
    auth: pick(tokens.auth),
    integrity: pick(tokens.integrity),
    clientId: pick(tokens.clientId),
    deviceId: pick(tokens.deviceId)
  };
}

async function readStoredTokens() {
  try {
    if (!fs.existsSync(tokenStorePath)) return null;
    const stored = JSON.parse(fs.readFileSync(tokenStorePath, 'utf8'));
    if (stored.encrypted) {
      if (!(await safeStorage.isAsyncEncryptionAvailable())) return null;
      const { result, shouldReEncrypt } = await safeStorage.decryptStringAsync(Buffer.from(stored.data, 'base64'));
      const tokens = sanitizeTokens(JSON.parse(result));
      if (shouldReEncrypt && tokens) await writeStoredTokens(tokens); // OS key was rotated
      return tokens;
    }
    return sanitizeTokens(stored.data);
  } catch (e) {
    console.error('[Auth] Failed to read stored tokens:', e.message);
    return null;
  }
}

async function writeStoredTokens(tokens) {
  try {
    let record;
    if (await safeStorage.isAsyncEncryptionAvailable()) {
      const encrypted = await safeStorage.encryptStringAsync(JSON.stringify(tokens));
      record = { encrypted: true, data: encrypted.toString('base64') };
    } else {
      console.warn('[Auth] OS encryption is not available, storing tokens unencrypted.');
      record = { encrypted: false, data: tokens };
    }
    fs.writeFileSync(tokenStorePath, JSON.stringify(record), 'utf8');
    return true;
  } catch (e) {
    console.error('[Auth] Failed to store tokens:', e.message);
    return false;
  }
}

// ============================================================
// twitch.tv web session for the hidden windows
// ------------------------------------------------------------
function tokenFromAuth(auth) {
  return String(auth || '').replace(/^OAuth\s+/i, '').trim();
}

async function clearTwitchWebSession() {
  const ses = session.defaultSession;
  try {
    const cookies = await ses.cookies.get({});
    for (const c of cookies) {
      const domain = (c.domain || '').replace(/^\./, '');
      if (domain === 'twitch.tv' || domain.endsWith('.twitch.tv')) {
        await ses.cookies.remove(`https://${domain}${c.path || '/'}`, c.name).catch(() => {});
      }
    }
    await ses.clearStorageData({
      origin: 'https://www.twitch.tv',
      storages: ['localstorage', 'indexdb', 'serviceworkers', 'cachestorage']
    }).catch(() => {});
    await ses.cookies.flushStore().catch(() => {});
  } catch (e) {
    console.error('[Auth] Failed to clear twitch.tv session:', e.message);
  }
}

async function syncTwitchWebSession(auth) {
  const token = tokenFromAuth(auth);
  if (!token) return;
  const ses = session.defaultSession;
  try {
    const existing = await ses.cookies.get({ name: 'auth-token' });
    const twitchCookies = existing.filter(c => (c.domain || '').replace(/^\./, '').endsWith('twitch.tv'));
    if (twitchCookies.some(c => c.value === token)) return; // already signed in with this token

    // Missing, or a different account left from an older version's web login:
    // start the web session clean so it cannot mix two accounts.
    if (twitchCookies.length > 0) await clearTwitchWebSession();

    await ses.cookies.set({
      url: 'https://www.twitch.tv',
      domain: '.twitch.tv',
      path: '/',
      name: 'auth-token',
      value: token,
      secure: true,
      httpOnly: false,
      sameSite: 'lax',
      expirationDate: Math.floor(Date.now() / 1000) + 365 * 24 * 60 * 60
    });
    await ses.cookies.flushStore().catch(() => {});
    console.log('[Auth] twitch.tv web session synced with the app login.');
  } catch (e) {
    console.error('[Auth] Failed to set twitch.tv auth cookie:', e.message);
  }
}

ipcMain.handle('auth-load-tokens', async () => {
  const tokens = await readStoredTokens();
  if (tokens && tokens.auth) await syncTwitchWebSession(tokens.auth);
  return tokens;
});

ipcMain.handle('auth-save-tokens', async (event, tokens) => {
  const clean = sanitizeTokens(tokens);
  if (!clean || !clean.auth) return false;
  const previous = await readStoredTokens();
  if (!await writeStoredTokens(clean)) return false;
  if (!previous || previous.auth !== clean.auth) {
    invalidateInventoryCache();
  }
  await syncTwitchWebSession(clean.auth);
  return true;
});

ipcMain.handle('auth-clear-tokens', async () => {
  try { if (fs.existsSync(tokenStorePath)) fs.unlinkSync(tokenStorePath); } catch (e) { /* ignore */ }
  invalidateInventoryCache();
  destroyFarmWindow();
  wsManager.disconnect();
  await clearTwitchWebSession();
  lastCapturedAuth = '';
  lastCapturedIntegrity = '';
  return true;
});

// ============================================================
// Token capture from twitch.tv traffic (integrity / device id)
// ============================================================
let lastCapturedAuth = '';
let lastCapturedIntegrity = '';

let refreshWin = null;
let isRefreshingToken = false;
let integrityRefreshTimer = null;
let tokenCapturedDuringRefresh = false;

function finishIntegrityRefresh(captured) {
  if (integrityRefreshTimer) {
    clearTimeout(integrityRefreshTimer);
    integrityRefreshTimer = null;
  }
  if (refreshWin && !refreshWin.isDestroyed()) refreshWin.destroy();
  refreshWin = null;
  if (!isRefreshingToken) return;
  isRefreshingToken = false;
  console.log(`[IntegrityBot] Silent window closed. Token captured: ${captured}`);
  if (!captured) sendToMain('integrity-refresh-failed', { reason: 'TIMEOUT' });
}

/**
 * The hidden watch window only needs the page script, the player and its stream.
 * Images and the chat connection are dropped there to save CPU and traffic.
 */
function setupFarmWindowFilter() {
  session.defaultSession.webRequest.onBeforeRequest((details, callback) => {
    const fromFarm = farmWin && !farmWin.isDestroyed() && details.webContentsId === farmWin.webContents.id;
    if (fromFarm && (details.resourceType === 'image' || /^wss:\/\/irc-ws\.chat\.twitch\.tv/.test(details.url))) {
      farmBlockedRequests++;
      return callback({ cancel: true });
    }
    callback({});
  });
}
let farmBlockedRequests = 0;

function setupLoginPermissions() {
  session.defaultSession.webRequest.onHeadersReceived({ urls: ['https://*.twitch.tv/*'] }, (details, callback) => {
    if (!loginWindow || details.webContentsId !== loginWindow.webContents.id || details.resourceType !== 'mainFrame') {
      callback({});
      return;
    }
    // Twitch requests a passkey on page load, covering the password form with Windows Security.
    const headers = details.responseHeaders || {};
    const key = Object.keys(headers).find(name => name.toLowerCase() === 'permissions-policy') || 'Permissions-Policy';
    headers[key] = [...(headers[key] || []), 'publickey-credentials-get=()'];
    callback({ responseHeaders: headers });
  });
}

function setupTokenCapture() {
  session.defaultSession.webRequest.onBeforeSendHeaders(
    { urls: ['*://gql.twitch.tv/gql'] },
    (details, callback) => {
      const h = details.requestHeaders;
      const auth = h['Authorization'] || h['authorization'];
      const integrity = h['Client-Integrity'] || h['client-integrity'];
      const clientId = h['Client-Id'] || h['client-id'];
      const deviceId = h['X-Device-Id'] || h['x-device-id'] || h['Device-Id'] || h['device-id'];
      const validAuth = auth && auth.includes('OAuth') ? auth : undefined;

      if (farmWin && !farmWin.isDestroyed() && details.webContentsId === farmWin.webContents.id) {
        if (validAuth) farmGqlStats.withAuth++;
        else farmGqlStats.guest++;
      }

      if (loginWindow && details.webContentsId === loginWindow.webContents.id) {
        callback({ requestHeaders: h });
        if (validAuth) loginWindow.verify({ auth: validAuth, integrity, clientId, deviceId });
        return;
      }

      if (validAuth || integrity) {
        const capturedForRefresh = isRefreshingToken && !!integrity && !tokenCapturedDuringRefresh;
        if (capturedForRefresh) {
          tokenCapturedDuringRefresh = true;
          console.log('[IntegrityBot] Captured new integrity token successfully!');
          setTimeout(() => finishIntegrityRefresh(true), 500);
        }

        // Only notify the renderer when something actually changed (or a refresh asked for it)
        const changed = (validAuth && validAuth !== lastCapturedAuth) || (integrity && integrity !== lastCapturedIntegrity);
        if (changed || capturedForRefresh) {
          if (validAuth) lastCapturedAuth = validAuth;
          if (integrity) lastCapturedIntegrity = integrity;
          sendToMain('auth-token-captured', { auth: validAuth, integrity, clientId, deviceId });
        }
      }
      callback({ requestHeaders: details.requestHeaders });
    }
  );
}

// ============================================================
// Window
// ============================================================
const createWindow = () => {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 1080,
    minHeight: 700,
    icon: path.join(__dirname, '../assets/icon.png'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      // The farm loop runs on this page's timers: keep them on time while it sits in the tray
      backgroundThrottling: false
    },
    titleBarStyle: 'hidden',
    titleBarOverlay: {
      color: '#0e0e10',
      symbolColor: '#bf94ff',
      height: 40
    },
    backgroundColor: '#0e0e10',
    show: false
  })

  // Started with --hidden (autostart with "start minimized") -> stay in tray.
  // A manual start from a shortcut always shows the window.
  const isHiddenLaunch = process.argv.includes('--hidden') || app.getLoginItemSettings().wasOpenedAsHidden === true;

  mainWindow.once('ready-to-show', () => {
    if (!isHiddenLaunch) {
      mainWindow.show();
      mainWindow.focus();
    }
  })

  // Fallback if ready-to-show is delayed
  setTimeout(() => {
    if (!isHiddenLaunch && mainWindow && !mainWindow.isDestroyed() && !mainWindow.isVisible()) {
      mainWindow.show();
      mainWindow.focus();
    }
  }, 2000)

  mainWindow.on('minimize', (event) => {
    event.preventDefault();
    mainWindow.hide();
  });

  // If the UI process dies or hangs, the farm loop dies with it: reload and resume farming
  const recover = (why) => {
    if (isQuitting || !mainWindow || mainWindow.isDestroyed()) return;
    const resume = farmRunningState;
    console.error(`[Main] UI ${why}; reloading${resume && resume.running ? ' and resuming the farm' : ''}`);
    mainWindow.webContents.once('did-finish-load', () => {
      if (selftest) {
        // A running check keeps its own status feed: restart it in the reloaded UI
        setTimeout(() => sendToMain('selftest-start', { mode: selftest.mode || (resume && resume.farmAllMode === false ? 'priority' : 'global') }), 5000);
      } else if (resume && resume.running) {
        setTimeout(() => sendToMain('resume-farm', resume), 5000);
      }
    });
    mainWindow.webContents.reload();
  };
  mainWindow.webContents.on('render-process-gone', (event, details) => {
    if (details.reason !== 'clean-exit') recover(`process gone (${details.reason})`);
  });
  let hangTimer = null;
  mainWindow.on('unresponsive', () => {
    if (!hangTimer) hangTimer = setTimeout(() => { hangTimer = null; recover('unresponsive for 60 s'); }, 60000);
  });
  mainWindow.on('responsive', () => { if (hangTimer) { clearTimeout(hangTimer); hangTimer = null; } });

  mainWindow.on('close', (event) => {
    if (!isQuitting) {
      event.preventDefault();
      mainWindow.hide();
    }
  });

  // The UI never opens windows or navigates away: links go to the OS browser (if allowed).
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    openExternalSafe(url);
    return { action: 'deny' };
  });
  const indexPath = path.normalize(path.join(__dirname, 'index.html')).toLowerCase();
  const isOwnPage = (url) => {
    try {
      return url.startsWith('file:') && path.normalize(fileURLToPath(url.split('#')[0])).toLowerCase() === indexPath;
    } catch (e) {
      return false;
    }
  };
  mainWindow.webContents.on('will-navigate', (event, url) => {
    if (!isOwnPage(url)) {
      event.preventDefault();
      openExternalSafe(url);
    }
  });

  mainWindow.loadFile(path.join(__dirname, 'index.html'))
}

if (gotSingleInstanceLock) {
  app.whenReady().then(() => {
    initFileLog()
    updater.cleanupOldExecutable(process.env.PORTABLE_EXECUTABLE_FILE)
    setupLoginPermissions()
    setupTokenCapture()
    setupFarmWindowFilter()
    createWindow()
    createTray()
    if (selftestOpts) {
      selftest = createSelftest(selftestContext(), selftestOpts);
      // Give the UI time to load the saved login and the campaign list
      mainWindow.webContents.once('did-finish-load', () => setTimeout(() => selftest.start().catch(e => console.error('[SELFTEST]', e)), 8000));
    }
    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) createWindow()
    })
  })
}

app.on('window-all-closed', () => {
  wsManager.disconnect();
  if (process.platform !== 'darwin') app.quit()
})

let loginWindow = null;

ipcMain.handle('twitch-login', (event) => {
  if (event.sender !== mainWindow.webContents) return;
  if (loginWindow) {
    loginWindow.focus();
    return;
  }

  const win = new BrowserWindow({
    parent: mainWindow,
    modal: true,
    width: 920,
    height: 780,
    autoHideMenuBar: true,
    title: 'Twitch Login — Sign in with your Twitch email or username',
    backgroundColor: '#0e0e10',
    webPreferences: { sandbox: true, contextIsolation: true, nodeIntegration: false }
  });
  loginWindow = win;
  const contents = win.webContents;
  win.on('page-title-updated', event => event.preventDefault());
  let showingHelp = false;
  function showLoginHelp() {
    if (showingHelp) return;
    showingHelp = true;
    setImmediate(async () => {
      try {
        if (win.isDestroyed()) return;
        await dialog.showMessageBox(win, {
          type: 'info',
          title: 'Twitch Login',
          message: 'Use your Twitch email or username to sign in.',
          detail: 'Google sign-in, passkeys and external pages are unavailable in this window.',
          buttons: ['OK']
        });
      } finally {
        showingHelp = false;
      }
    });
  }
  contents.setWindowOpenHandler(() => {
    showLoginHelp();
    return { action: 'deny' };
  });
  function restrictNavigation(event, url) {
    if (isTwitchLoginUrl(url)) return;
    event.preventDefault();
    showLoginHelp();
  }
  contents.on('will-navigate', restrictNavigation);
  contents.on('will-redirect', restrictNavigation);

  return new Promise(resolve => {
    let verifying = false;
    function finish(result) {
      if (loginWindow !== win) return;
      loginWindow = null;
      resolve(result);
      if (!win.isDestroyed()) win.destroy();
    }
    win.once('closed', () => finish(null));
    contents.once('render-process-gone', () => finish({ error: 'Twitch login window closed unexpectedly.' }));
    win.verify = async tokens => {
      if (verifying) return;
      verifying = true;
      try {
        const response = await gql.execute('GetUserInfo', {}, buildHeaders(tokens));
        const user = response?.data?.currentUser;
        if (user?.id) finish({ tokens, user });
        else finish({ error: response?.error || 'Twitch could not verify your account. Please try again.' });
      } catch {
        finish({ error: 'Could not reach Twitch to verify your account.' });
      }
    };
    win.loadURL('https://www.twitch.tv/login').catch(error => {
      if (error.code !== 'ERR_ABORTED') finish({ error: 'Could not open Twitch. ' + error.code });
    });
  });
});

ipcMain.handle('get-user-info', async (event, tokens) => {
  return await gql.execute('GetUserInfo', {}, buildHeaders(tokens));
});

ipcMain.handle('fetch-campaigns', async (event, tokens, options = {}) => {
  const key = tokens && tokens.auth;
  const now = Date.now();
  if (!options.force && key && campaignsCache.key === key && campaignsCache.data && now - campaignsCache.timestamp < CAMPAIGNS_TTL_MS) {
    return campaignsCache.data;
  }
  const headers = buildHeaders(tokens);
  let data = await gql.execute('ViewerDropsDashboard', {}, headers);

  if (data.error === 'HASH_EXPIRED') {
    console.log('[GQL] Hash expired for ViewerDropsDashboard, using raw query fallback...');
    data = await _fetchCampaignsFallback(headers);
  }
  if (!data.error && Array.isArray(data?.data?.currentUser?.dropCampaigns)) {
    campaignsCache = { key, data, timestamp: now };
  }
  return data;
});

/**
 * Raw GQL POST with timeout and the same error classification as GraphQLManager.
 */
async function gqlRaw(headers, body, timeoutMs = 15000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch('https://gql.twitch.tv/gql', {
      method: 'POST',
      headers,
      signal: controller.signal,
      body: JSON.stringify(body)
    });
    if (res.status === 401) return { error: 'AUTH_EXPIRED' };
    const text = await res.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch (e) {
      return { error: `HTTP_${res.status}` };
    }
    const classified = classifyResponse(data);
    if (classified) return { error: classified, details: data.errors };
    return data;
  } catch (e) {
    return { error: e.message };
  } finally {
    clearTimeout(timer);
  }
}

// Fallback with raw query (in case persisted hash expires)
async function _fetchCampaignsFallback(headers) {
  return gqlRaw(headers, {
    operationName: 'ViewerDropsDashboard',
    variables: {},
    query: `query ViewerDropsDashboard { currentUser { dropCurrentSession { dropID game { id displayName } currentMinutesWatched requiredMinutesWatched } dropCampaigns { id status detailsURL accountLinkURL self { isAccountConnected } allow { channels { name } isEnabled } game { id displayName viewersCount boxArtURL } name startAt endAt timeBasedDrops { id requiredMinutesWatched requiredSubs name startAt endAt benefitEdges { benefit { id name imageAssetURL distributionType } } self { dropInstanceID currentMinutesWatched isClaimed hasPreconditionsMet } } } } }`
  });
}

// Twitch game ids by name, for box art of games that have no active campaign (priority / banned chips).
// Public data: works without a login. Unknown names come back as null.
ipcMain.handle('get-game-ids', async (event, names, tokens) => {
  const list = [...new Set((Array.isArray(names) ? names : []).map(n => String(n || '').trim()).filter(n => n && n.length <= 100))].slice(0, 50);
  if (!list.length) return {};
  const vars = {};
  const parts = list.map((n, i) => { vars['n' + i] = n; return `g${i}: game(name: $n${i}) { id }`; });
  const query = `query GameIds(${list.map((_, i) => '$n' + i + ': String!').join(', ')}) { ${parts.join(' ')} }`;
  const res = await gqlRaw(buildHeaders({ clientId: tokens && tokens.clientId }), { operationName: 'GameIds', query, variables: vars });
  if (!res || res.error || !res.data) return { error: (res && res.error) || 'NO_DATA' };
  const out = {};
  list.forEach((n, i) => { out[n] = res.data['g' + i] ? res.data['g' + i].id : null; });
  return out;
});

ipcMain.handle('claim-drop', async (event, dropInstanceId, tokens) => {
  const res = await gql.execute('ClaimDropRewards', {
    input: { dropInstanceID: dropInstanceId }
  }, buildHeaders(tokens));
  invalidateInventoryCache();
  return res;
});

// Is the channel still live, and with which game? Used to tell "streamer went offline /
// switched game" apart from a real stall.
ipcMain.handle('get-stream-info', async (event, login, tokens) => {
  const l = String(login || '').toLowerCase();
  if (!/^[a-z0-9_]{1,25}$/.test(l)) return { error: 'BAD_LOGIN' };
  const res = await gqlRaw(buildHeaders(tokens), {
    operationName: 'StreamInfo',
    variables: { login: l },
    query: 'query StreamInfo($login: String!) { user(login: $login) { id stream { id game { id name } } } }'
  }, 10000);
  if (res.error) return { error: res.error };
  const user = res?.data?.user;
  if (!user) return { error: 'NO_USER' };
  return { live: !!user.stream, game: user.stream?.game ? { id: String(user.stream.game.id), name: user.stream.game.name } : null };
});

function normalizeGameArg(game) {
  if (game && typeof game === 'object') {
    return { id: game.id ? String(game.id) : '', name: String(game.name || '') };
  }
  return { id: '', name: String(game || '') };
}

function streamGameMatches(streamGame, game) {
  if (!streamGame) return false;
  if (game.id && streamGame.id && String(streamGame.id) === game.id) return true;
  const target = game.name.toLowerCase();
  return !!target && [streamGame.name, streamGame.displayName].some(n => (n || '').toLowerCase() === target);
}

const STREAM_NODE_FIELDS = 'title broadcaster { id login } game { id name displayName } freeformTags { name }';

ipcMain.handle('find-streamer', async (event, gameArg, tokens, whitelistedLogins = null) => {
  try {
    const headers = buildHeaders(tokens);
    const game = normalizeGameArg(gameArg);

    if (whitelistedLogins && Array.isArray(whitelistedLogins) && whitelistedLogins.length > 0) {
      console.log(`[GQL] Checking live status for whitelisted channels: ${whitelistedLogins.join(', ')}`);
      const data = await gqlRaw(headers, {
        query: `query($logins: [String!]) {
          users(logins: $logins) {
            id
            login
            stream { title game { id name displayName } freeformTags { name } }
          }
        }`,
        variables: { logins: whitelistedLogins.slice(0, 100) }
      });
      if (data.error) return data;
      const users = data?.data?.users || [];
      const edges = users
        // Live AND playing the campaign's game: a whitelisted channel streaming
        // something else does not earn drops for this campaign.
        .filter(u => u && u.stream && streamGameMatches(u.stream.game, game))
        .map(u => ({
          node: {
            title: u.stream.title || '',
            broadcaster: { id: u.id, login: u.login },
            game: u.stream.game,
            freeformTags: u.stream.freeformTags || []
          }
        }));
      return { data: { game: { streams: { edges } } }, dropsFiltered: false, whitelisted: true };
    }

    // Look the game up by id when we have it (display names are not unique / can change)
    const selector = game.id ? 'game(id: $game)' : 'game(name: $game)';
    const varType = game.id ? 'ID' : 'String';
    const variables = { game: game.id || game.name };

    // Twitch's own "Drops enabled" directory filter (same as the website / TwitchDropsMiner)
    const filtered = await gqlRaw(headers, {
      query: `query($game: ${varType}) { ${selector} { id streams(first: 50, options: { systemFilters: [DROPS_ENABLED] }) { edges { node { ${STREAM_NODE_FIELDS} } } } } }`,
      variables
    });
    if (!filtered.error && filtered?.data?.game) {
      return { data: filtered.data, dropsFiltered: true };
    }
    if (filtered.error === 'AUTH_EXPIRED') return filtered;

    console.warn('[GQL] DROPS_ENABLED stream filter failed, falling back to plain stream list:', filtered.error || 'no game');
    const plain = await gqlRaw(headers, {
      query: `query($game: ${varType}) { ${selector} { id streams(first: 50) { edges { node { ${STREAM_NODE_FIELDS} } } } } }`,
      variables
    });
    if (plain.error) return plain;
    return { data: plain.data, dropsFiltered: false };
  } catch (e) {
    return { error: e.message };
  }
});

/**
 * Which drop campaigns each channel gives THIS viewer (Twitch's own answer, it already leaves out
 * campaigns the account has finished). Up to 30 channels, 15 per request. No integrity token needed.
 * Returns { byChannel: { [channelId]: [campaignId, ...] } } or { error }.
 */
ipcMain.handle('get-channels-campaigns', async (event, channelIds, tokens) => {
  const ids = (Array.isArray(channelIds) ? channelIds : []).map(String).filter(id => /^\d{1,20}$/.test(id)).slice(0, 30);
  if (!ids.length) return { byChannel: {} };
  // Twitch allows at most 15 aliased root fields per query: ask in chunks, in parallel
  const chunks = [];
  for (let i = 0; i < ids.length; i += 15) chunks.push(ids.slice(i, i + 15));
  const headers = buildHeaders(tokens);
  const results = await Promise.all(chunks.map(chunk => gqlRaw(headers, {
    operationName: 'ChannelsDropCampaigns',
    query: `query ChannelsDropCampaigns { ${chunk.map((id, i) => `c${i}: channel(id: "${id}") { id viewerDropCampaigns { id } }`).join(' ')} }`
  }, 15000)));
  const byChannel = {};
  for (let k = 0; k < chunks.length; k++) {
    const res = results[k];
    if (res.error) return { error: res.error };
    if (!res.data) return { error: res.errors?.[0]?.message || 'NO_DATA' };
    chunks[k].forEach((id, i) => {
      const ch = res.data[`c${i}`];
      byChannel[id] = ch ? (ch.viewerDropCampaigns || []).map(c => c.id) : [];
    });
  }
  return { byChannel };
});

const DROP_SESSION_RAW_QUERY = 'query DropCurrentSessionContext($channelLogin: String, $channelID: ID) { currentUser { id dropCurrentSession(channelLogin: $channelLogin, channelID: $channelID) { channel { id name displayName } game { id displayName } currentMinutesWatched requiredMinutesWatched dropID } } }';

ipcMain.handle('get-drop-session', async (event, channelId, tokens, channelLogin = "") => {
  const variables = { channelLogin, channelID: String(channelId) };
  const headers = buildHeaders(tokens);
  const res = await gql.execute('DropCurrentSessionContext', variables, headers, { arrayWrap: true });
  const first = Array.isArray(res) ? res[0] : res;
  if (first && !first.error && !(first.errors && first.errors.length) && first.data) return res;
  // Persisted hash rejected or changed: the same query as text (verified against Twitch's schema)
  if (first && first.error === 'AUTH_EXPIRED') return res;
  console.log('[GQL] DropCurrentSessionContext hash failed, using raw query.');
  return gqlRaw(headers, [{ operationName: 'DropCurrentSessionContext', variables, query: DROP_SESSION_RAW_QUERY }], 10000);
});

let inventoryRequests = 0;
ipcMain.handle('get-inventory', async (event, tokens) => {
  if (!tokens || !tokens.auth) return { error: 'NOT_LOGGED_IN' };

  const now = Date.now();
  const key = tokens.auth;
  if (inventoryCache.data && inventoryCache.key === key && (now - inventoryCache.timestamp) < inventoryTtl()) {
    return inventoryCache.data;
  }

  const headers = buildHeaders(tokens);
  inventoryRequests++;
  let data = await gql.execute('Inventory', {}, headers);

  if (data.error === 'HASH_EXPIRED') {
    data = await _fetchInventoryFallback(headers);
  }

  if (!data.error) {
    inventoryCache = { key, data, timestamp: now };
  }
  return data;
});

async function _fetchInventoryFallback(headers) {
  return gqlRaw(headers, {
    variables: {},
    query: `query Inventory { currentUser { inventory { dropCampaignsInProgress { id status detailsURL allow { channels { name } isEnabled } game { id displayName viewersCount boxArtURL } name startAt endAt timeBasedDrops { id requiredMinutesWatched requiredSubs name startAt endAt benefitEdges { benefit { id name imageAssetURL distributionType } } self { dropInstanceID currentMinutesWatched isClaimed hasPreconditionsMet } } } gameEventDrops { id name lastAwardedAt imageURL totalCount } } } }`
  });
}

/**
 * WebSocket communication handlers for real-time progress updates
 */

ipcMain.handle('ws-connect', async (event, userId, authToken) => {
  try {
    const status = wsManager.getStatus();
    if (status.connected && status.userId === userId && status.subscribed) {
      console.log(`[WS] Already connected and subscribed for userId ${userId}. Skipping redundant connect.`);
      return { success: true, alreadyConnected: true };
    }

    wsManager.removeAllListeners();
    wsManager.on('drop-progress', (data) => {
      if (selftest) selftest.onWsProgress(data);
      // Finished: the next inventory read must be fresh so the reward is claimed right away
      if (Number(data.currentProgress) >= Number(data.requiredProgress) && Number(data.requiredProgress) > 0) invalidateInventoryCache();
      sendToMain('ws-drop-progress', data);
    });
    wsManager.on('drop-claim', (data) => {
      invalidateInventoryCache();
      sendToMain('ws-drop-claim', data);
    });
    wsManager.on('drop-event', (data) => sendToMain('ws-drop-event', data));
    wsManager.on('disconnected', (data) => sendToMain('ws-disconnected', data));
    wsManager.on('auth-error', (data) => sendToMain('ws-auth-error', data));
    wsManager.on('channel-event', (data) => sendToMain('ws-channel-event', data));

    wsManager.connect(userId, authToken);
    return { success: true };
  } catch (e) {
    return { error: e.message };
  }
});

ipcMain.handle('ws-status', async () => wsManager.getStatus());
ipcMain.on('ws-watch-channel', (event, channelId) => wsManager.watchChannel(channelId || null));
ipcMain.handle('ws-disconnect', async () => { wsManager.disconnect(); return { success: true }; });
ipcMain.handle('get-app-version', () => app.getVersion());

// ---- Updates (portable build): check, download with SHA-256 check, swap the exe, restart
const updater = require('./updater');
let pendingUpdate = null; // { version, file }
let updateBusy = false;

ipcMain.handle('update-check', async () => {
  try {
    const info = await updater.checkForUpdate(app.getVersion());
    // Installing in place only works for the portable .exe; a dev run just shows the link
    info.canInstall = !!process.env.PORTABLE_EXECUTABLE_FILE && !info.error;
    return info;
  } catch (e) {
    return { error: e.message };
  }
});

ipcMain.handle('update-download', async () => {
  if (updateBusy) return { error: 'BUSY' };
  const exe = process.env.PORTABLE_EXECUTABLE_FILE;
  if (!exe) return { error: 'Only the portable .exe can update itself' };
  updateBusy = true;
  try {
    const info = await updater.checkForUpdate(app.getVersion());
    if (info.error) return { error: info.error };
    if (!info.newer) return { error: 'Already up to date' };
    const dest = path.join(app.getPath('userData'), 'updates', info.asset.name);
    let lastPct = -1;
    await updater.downloadVerified(info.asset, dest, (done, total) => {
      const pct = total ? Math.floor(done * 100 / total) : 0;
      if (pct !== lastPct) { lastPct = pct; sendToMain('update-progress', { pct }); }
    });
    pendingUpdate = { version: info.version, file: dest };
    console.log(`[Update] v${info.version} downloaded and verified (sha256 ${info.asset.sha256.slice(0, 12)}...)`);
    return { ready: true, version: info.version };
  } catch (e) {
    console.error('[Update]', e.message);
    return { error: e.message };
  } finally {
    updateBusy = false;
  }
});

ipcMain.handle('update-install', async () => {
  const exe = process.env.PORTABLE_EXECUTABLE_FILE;
  if (!pendingUpdate || !exe || !fs.existsSync(pendingUpdate.file)) return { error: 'No downloaded update' };
  try {
    updater.swapExecutable(exe, pendingUpdate.file);
    console.log(`[Update] Installed v${pendingUpdate.version}, restarting`);
    require('child_process').spawn(exe, [], { detached: true, stdio: 'ignore' }).unref();
    isQuitting = true;
    app.quit();
    return { ok: true };
  } catch (e) {
    console.error('[Update] install failed', e.message);
    return { error: e.message };
  }
});

// Discord RPC IPC handlers
ipcMain.on('rpc-toggle', (event, enabled) => {
  if (enabled) {
    if (!rpc.enabled) rpc.start();
  } else if (rpc.enabled) {
    rpc.stop();
  }
});

ipcMain.on('rpc-update', (event, activity) => {
  rpc.setActivity(activity);
});

ipcMain.on('rpc-set-client-id', (event, clientId) => {
  if (typeof clientId !== 'string' || !/^\d{5,25}$/.test(clientId)) return;
  if (rpc.clientId !== clientId) {
    rpc.clientId = clientId;
    if (rpc.enabled) {
      console.log('[Main IPC] Client ID updated while RPC enabled. Restarting...');
      rpc.stop();
      rpc.start();
    }
  }
});

// ============================================================
// Farm Window
// ============================================================

let farmWin = null;
let farmLogin = null;
// GQL requests made by the twitch.tv page in the farm window: with the OAuth token = signed in
let farmGqlStats = { withAuth: 0, guest: 0 };

/**
 * What the hidden farm window is really doing: signed in or guest, video playing or not.
 */
async function probeFarmWindow() {
  const win = farmWin;
  if (!win || win.isDestroyed()) return { open: false };
  let page;
  try {
    page = await win.webContents.executeJavaScript(`(() => {
      const v = document.querySelector('video');
      return {
        url: location.href,
        pageSeesAuthCookie: /(?:^|; )auth-token=/.test(document.cookie),
        video: v ? { paused: v.paused, muted: v.muted, currentTime: v.currentTime, readyState: v.readyState, height: v.videoHeight } : null,
        contentGate: !!document.querySelector('[data-a-target="content-classification-gate-overlay-start-watching-button"], [data-a-target="player-overlay-mature-accept"]')
      };
    })()`, true);
  } catch (e) {
    page = { error: e.message };
  }
  const stored = await readStoredTokens();
  const cookies = await session.defaultSession.cookies.get({ url: 'https://www.twitch.tv', name: 'auth-token' }).catch(() => []);
  const appToken = tokenFromAuth(stored && stored.auth);
  return {
    open: true,
    channel: farmLogin,
    ...page,
    cookieMatchesAppLogin: !!appToken && cookies.some(c => c.value === appToken),
    gqlWithAuth: farmGqlStats.withAuth,
    gqlGuest: farmGqlStats.guest,
    blockedRequests: farmBlockedRequests,
    signedIn: farmGqlStats.withAuth > 0 ? true : (farmGqlStats.guest > 0 ? false : null)
  };
}

async function reportFarmWindowState(win) {
  if (win !== farmWin || !win || win.isDestroyed()) return;
  const p = await probeFarmWindow();
  if (!p.open) return;
  if (p.signedIn === true) {
    sendToMain('log-msg', { msg: `[Farm] Watch window @${p.channel}: signed in to Twitch (requests carry your token).`, type: 'farm' });
  } else if (p.signedIn === false) {
    sendToMain('log-msg', { msg: `[Farm] Watch window @${p.channel} is NOT signed in (guest). Guests earn no drops.`, type: 'error' });
  } else {
    sendToMain('log-msg', { msg: `[Farm] Watch window @${p.channel}: no Twitch requests seen yet, sign-in state unknown.`, type: 'warn' });
  }
  if (!p.video) {
    sendToMain('log-msg', { msg: `[Farm] Watch window @${p.channel}: no video element on the page.`, type: 'warn' });
  } else if (p.video.paused) {
    sendToMain('log-msg', { msg: `[Farm] Watch window @${p.channel}: video is paused.`, type: 'warn' });
  }
}

// A twitch.tv page that stays open for hours keeps growing in memory: reload it now and then.
// The stall check allows the minute or so this costs.
const FARM_WINDOW_RELOAD_MS = 4 * 60 * 60 * 1000;
let farmReloadTimer = null;

function destroyFarmWindow() {
  if (farmReloadTimer) { clearInterval(farmReloadTimer); farmReloadTimer = null; }
  if (farmWin && !farmWin.isDestroyed()) farmWin.destroy();
  farmWin = null;
  farmLogin = null;
}

ipcMain.on('start-farm', (event, username) => {
  destroyFarmWindow();
  const login = String(username || '').toLowerCase();
  if (!/^[a-z0-9_]{1,25}$/.test(login)) return;

  farmWin = new BrowserWindow({
    width: 800, height: 600,
    show: false,
    webPreferences: { ...twitchWindowPreferences }
  });
  lockDownTwitchWindow(farmWin);
  farmLogin = login;
  farmGqlStats = { withAuth: 0, guest: 0 };
  {
    const w = farmWin;
    farmReloadTimer = setInterval(() => {
      if (w.isDestroyed() || w !== farmWin) return;
      console.log(`[Farm] Reloading watch window @${login} (memory housekeeping)`);
      w.webContents.reloadIgnoringCache();
    }, FARM_WINDOW_RELOAD_MS);
  }
  { const w = farmWin; setTimeout(() => reportFarmWindowState(w).catch(() => {}), 25000); }

  farmWin.webContents.setAudioMuted(true);

  const win = farmWin;
  win.webContents.on('did-finish-load', () => {
    if (win.isDestroyed() || !/^https:\/\/www\.twitch\.tv\/[a-z0-9_]+\/?$/i.test(win.webContents.getURL())) return;
    // Fallbacks for prompts that stop playback. Nothing else on the page is touched:
    // whether minutes are earned is judged from Twitch's API (progress-monitor.js).
    win.webContents.executeJavaScript(`
      setInterval(() => {
        const prompt = document.querySelector('button[aria-label="Yes, I am still watching"]');
        if (prompt) prompt.click();
        const gate = document.querySelector('[data-a-target="content-classification-gate-overlay-start-watching-button"], [data-a-target="player-overlay-mature-accept"]');
        if (gate) gate.click();
        const video = document.querySelector('video');
        if (video && video.paused) video.play().catch(() => {});
      }, 30000);
    `).catch(() => { });
    console.log('[Farm] Window active for: ' + login);
  });

  // The player reads its quality and mute choice from localStorage on start: set the lowest
  // quality before the channel page loads, no clicking through the settings menu.
  // robots.txt is the lightest page on the twitch.tv origin.
  win.loadURL('https://www.twitch.tv/robots.txt')
    .then(() => win.isDestroyed() ? null : win.webContents.executeJavaScript(`(() => {
      localStorage.setItem('video-quality', JSON.stringify({ default: '160p30' }));
      localStorage.setItem('quality-bitrate', '160000');
      localStorage.setItem('video-quality-highest-available', 'false');
      localStorage.setItem('video-muted', JSON.stringify({ default: true }));
    })()`))
    .catch(e => console.error('[Farm] Could not preset player settings:', e.message))
    .finally(() => {
      if (!win.isDestroyed()) win.loadURL(`https://www.twitch.tv/${login}`).catch(() => {});
    });
});

function selftestContext() {
  return {
    app, gql, buildHeaders, readStoredTokens, probeFarmWindow, sendToMain, ipcMain,
    stopFarm: destroyFarmWindow,
    inventoryRequests: () => inventoryRequests,
    captureFarmWindow: async () => (farmWin && !farmWin.isDestroyed()) ? (await farmWin.webContents.capturePage()).toPNG() : null,
    userDataDir: app.getPath('userData'),
    crashUi: () => { if (mainWindow && !mainWindow.isDestroyed()) mainWindow.webContents.forcefullyCrashRenderer(); },
    onFinish: (report, file) => {
      selftest = null;
      sendToMain('selftest-finished', { summary: report.summary, farming: report.verdict.farming, file });
      notify('Diagnostics finished', report.summary.split('\n')[0]);
    }
  };
}

// Diagnostics from the settings page: the same check as --selftest, without quitting
ipcMain.handle('selftest-run', async (event, minutes) => {
  if (selftest) return { error: 'ALREADY_RUNNING' };
  const m = Math.max(3, Math.min(60, parseInt(minutes, 10) || 10));
  selftest = createSelftest(selftestContext(), { minutes: m, mode: null, interactive: true });
  selftest.start().catch(e => console.error('[SELFTEST]', e));
  return { started: true, minutes: m };
});

// UI log lines into the log file
ipcMain.on('log-append', (event, entry) => {
  if (fileLog && entry) fileLog.write(String(entry.type || 'info'), String(entry.msg || '').substring(0, 2000));
});

ipcMain.handle('open-logs-folder', async () => {
  const dir = require('path').join(app.getPath('userData'), 'logs');
  fs.mkdirSync(dir, { recursive: true });
  return shell.openPath(dir);
});

function notify(title, body) {
  try {
    if (!Notification.isSupported()) return;
    const n = new Notification({ title: String(title).substring(0, 64), body: String(body || '').substring(0, 250), silent: false });
    n.on('click', () => { if (mainWindow && !mainWindow.isDestroyed()) { mainWindow.show(); mainWindow.focus(); } });
    n.show();
  } catch (e) {
    console.error('[Notify]', e.message);
  }
}
ipcMain.on('notify', (event, data) => notify(data && data.title, data && data.body));

// What the UI is farming, so a crashed UI can be brought back to the same state
let farmRunningState = null;
ipcMain.on('farm-state', (event, state) => {
  farmRunningState = state && typeof state === 'object' ? { running: !!state.running, farmAllMode: !!state.farmAllMode } : null;
});

ipcMain.on('stop-farm', () => {
  destroyFarmWindow();
  wsManager.watchChannel(null);
});

// ============================================================
// Claim window (fallback when the claimDropRewards mutation fails)
// ============================================================
let claimWin = null;
let isProcessingClaim = false;
let claimDeadlineTimer = null;
const CLAIM_WINDOW_DEADLINE_MS = 60000;

function finishClaimWindow(reason) {
  if (!isProcessingClaim) return;
  if (claimDeadlineTimer) {
    clearTimeout(claimDeadlineTimer);
    claimDeadlineTimer = null;
  }
  if (claimWin && !claimWin.isDestroyed()) claimWin.destroy();
  claimWin = null;
  isProcessingClaim = false;
  invalidateInventoryCache();
  sendToMain('log-msg', { msg: `[Window-Claim] Process finished (${reason}). Refreshing inventory...`, type: 'system', refresh: true });
}

ipcMain.on('claim-via-window', () => {
  if (claimWin || isProcessingClaim) return;
  isProcessingClaim = true;

  console.log("[ClaimBot] Opening hidden claim window...");
  claimWin = new BrowserWindow({
    width: 1000, height: 800,
    show: false,
    webPreferences: { ...twitchWindowPreferences }
  });
  lockDownTwitchWindow(claimWin);
  claimWin.webContents.setAudioMuted(true);

  // Whatever happens (page never loads, script hangs), the window is gone after the deadline.
  claimDeadlineTimer = setTimeout(() => finishClaimWindow('timeout'), CLAIM_WINDOW_DEADLINE_MS);

  const win = claimWin;
  win.webContents.on('did-fail-load', (event, errorCode, errorDescription, validatedURL, isMainFrame) => {
    // -3 (ERR_ABORTED) is a navigation replaced by another one, not a failure
    if (isMainFrame === false || errorCode === -3) return;
    sendToMain('log-msg', { msg: `[Window-Claim] Inventory page failed to load: ${errorDescription}`, type: 'warn' });
    finishClaimWindow('load failed');
  });

  win.webContents.once('did-finish-load', async () => {
    sendToMain('log-msg', { msg: `[Window-Claim] Inventory page loaded. Waiting 10s for items to appear...`, type: 'info' });
    await new Promise(r => setTimeout(r, 10000));
    if (win.isDestroyed()) return;

    try {
      const results = await win.webContents.executeJavaScript(`
                (() => {
                    const clickedDetails = [];
                    const seen = new Set();
                    document.querySelectorAll('button').forEach(btn => {
                        if (seen.has(btn)) return;
                        const html = btn.outerHTML.toLowerCase();
                        const text = (btn.innerText || "").toLowerCase().trim();

                        const isClaimText = [
                            'claim', 'claim now', 'claim reward', 'claim drop',
                            'получить', 'получить сейчас', 'получить награду', 'забрать', 'забрать сейчас',
                            'abholen', 'jetzt abholen',
                            'reclamar', 'reclamar ahora',
                            'resgatar', 'resgatar agora',
                            'récupérer', 'obtenir',
                            'odbierz', 'odbierz teraz',
                            'riscatta', 'al', '받기', '受け取る', '领取'
                        ].some(word => {
                            if (word === 'al') return text === 'al';
                            return text.includes(word);
                        });

                        const isClaimAttr = html.includes('claim-button') ||
                                            html.includes('claim_drop') ||
                                            html.includes('claim-reward') ||
                                            html.includes('claimbutton');

                        const style = window.getComputedStyle(btn);
                        const isVisible = style.display !== 'none' && style.visibility !== 'hidden';

                        if ((isClaimText || isClaimAttr) && !btn.disabled && isVisible) {
                            btn.click();
                            clickedDetails.push({ text: btn.innerText.trim().substring(0, 60) });
                            seen.add(btn);
                        }
                    });
                    return clickedDetails;
                })();
            `);

      const list = Array.isArray(results) ? results : [];
      console.log(`[ClaimBot] Script executed. Clicked buttons:`, JSON.stringify(list));
      const btnTexts = list.map(r => String(r.text || 'Claim')).join(', ');
      sendToMain('log-msg', {
        msg: `[Window-Claim] Search complete. Clicked buttons: ${list.length} (${btnTexts || 'none'})`,
        type: list.length > 0 ? 'farm' : 'info'
      });
    } catch (e) {
      console.error("[ClaimBot] Script failed:", e);
      sendToMain('log-msg', { msg: `[Window-Claim] ${e.message}`, type: 'warn' });
    }
    // Give Twitch 15 seconds to finish the claim requests, then close
    setTimeout(() => finishClaimWindow('done'), 15000);
  });

  claimWin.loadURL('https://www.twitch.tv/drops/inventory').catch(() => {});
});

// ============================================================
// Integrity token refresh window
// ============================================================
ipcMain.on('refresh-integrity-token', () => {
  if (refreshWin || isRefreshingToken) return;
  isRefreshingToken = true;
  tokenCapturedDuringRefresh = false;

  console.log("[IntegrityBot] Opening silent window to refresh integrity token...");
  sendToMain('log-msg', { msg: `[IntegrityBot] Refreshing security token in background...`, type: 'info' });

  refreshWin = new BrowserWindow({
    width: 600, height: 800,
    show: false,
    webPreferences: { ...twitchWindowPreferences }
  });
  lockDownTwitchWindow(refreshWin);
  refreshWin.webContents.setAudioMuted(true);
  refreshWin.webContents.on('did-fail-load', (event, errorCode, errorDescription, validatedURL, isMainFrame) => {
    if (isMainFrame === false || errorCode === -3) return;
    console.warn('[IntegrityBot] Page failed to load:', errorDescription);
    finishIntegrityRefresh(tokenCapturedDuringRefresh);
  });
  refreshWin.loadURL('https://www.twitch.tv/drops/inventory').catch(() => {});

  if (integrityRefreshTimer) clearTimeout(integrityRefreshTimer);
  // Wait up to 12 seconds for GQL traffic to trigger token capture
  integrityRefreshTimer = setTimeout(() => finishIntegrityRefresh(tokenCapturedDuringRefresh), 12000);
});
