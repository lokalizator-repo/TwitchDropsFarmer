const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('electronAPI', {
  // Auth
  // Forward both: a refreshed integrity token often comes from a request without
  // an Authorization header, and it is exactly what an INTEGRITY_REQUIRED retry needs.
  onTokenCaptured: (callback) => ipcRenderer.on('auth-token-captured', (_event, value) => {
    if (value && (value.auth || value.integrity)) callback(value)
  }),
  onIntegrityRefreshFailed: (callback) => ipcRenderer.on('integrity-refresh-failed', (_event, value) => callback(value)),
  requestDeviceCode: () => ipcRenderer.invoke('request-device-code'),
  pollDeviceToken: (deviceCode) => ipcRenderer.invoke('poll-device-token', deviceCode),
  loadTokens: () => ipcRenderer.invoke('auth-load-tokens'),
  saveTokens: (tokens) => ipcRenderer.invoke('auth-save-tokens', tokens),
  clearTokens: () => ipcRenderer.invoke('auth-clear-tokens'),

  // GQL Queries
  getCampaigns: (tokens) => ipcRenderer.invoke('fetch-campaigns', tokens),
  findStreamer: (game, tokens, whitelistedLogins = null) => ipcRenderer.invoke('find-streamer', game, tokens, whitelistedLogins),
  getDropSession: (channelId, tokens, channelLogin) => ipcRenderer.invoke('get-drop-session', channelId, tokens, channelLogin),
  getInventory: (tokens) => ipcRenderer.invoke('get-inventory', tokens),
  getUserInfo: (tokens) => ipcRenderer.invoke('get-user-info', tokens),
  getGameIds: (names, tokens) => ipcRenderer.invoke('get-game-ids', names, tokens),
  claimDrop: (dropInstanceId, tokens) => ipcRenderer.invoke('claim-drop', dropInstanceId, tokens),
  getStreamInfo: (login, tokens) => ipcRenderer.invoke('get-stream-info', login, tokens),
  getChannelsCampaigns: (channelIds, tokens) => ipcRenderer.invoke('get-channels-campaigns', channelIds, tokens),

  // Farm control
  startFarm: (username) => ipcRenderer.send('start-farm', username),
  stopFarm: () => ipcRenderer.send('stop-farm'),
  claimViaWindow: () => ipcRenderer.send('claim-via-window'),
  refreshIntegrityToken: () => ipcRenderer.send('refresh-integrity-token'),
  updateTrayTooltip: (text) => ipcRenderer.send('update-tray-tooltip', text),
  setTaskbarProgress: (value) => ipcRenderer.send('taskbar-progress', value),
  minimizeToTray: () => ipcRenderer.send('minimize-to-tray'),

  // WebSocket
  wsConnect: (userId, authToken) => ipcRenderer.invoke('ws-connect', userId, authToken),
  wsStatus: () => ipcRenderer.invoke('ws-status'),
  wsDisconnect: () => ipcRenderer.invoke('ws-disconnect'),
  onWsDropProgress: (callback) => ipcRenderer.on('ws-drop-progress', (_event, data) => callback(data)),
  onWsDropClaim: (callback) => ipcRenderer.on('ws-drop-claim', (_event, data) => callback(data)),
  onWsDropEvent: (callback) => ipcRenderer.on('ws-drop-event', (_event, data) => callback(data)),
  onWsDisconnected: (callback) => ipcRenderer.on('ws-disconnected', (_event, data) => callback(data)),
  onWsAuthError: (callback) => ipcRenderer.on('ws-auth-error', (_event, data) => callback(data)),
  onWsChannelEvent: (callback) => ipcRenderer.on('ws-channel-event', (_event, data) => callback(data)),
  wsWatchChannel: (channelId) => ipcRenderer.send('ws-watch-channel', channelId),
  onLogMsg: (callback) => ipcRenderer.on('log-msg', (_event, data) => callback(data)),

  // Discord RPC
  rpcToggle: (enabled) => ipcRenderer.send('rpc-toggle', enabled),
  rpcUpdate: (activity) => ipcRenderer.send('rpc-update', activity),
  rpcSetClientId: (clientId) => ipcRenderer.send('rpc-set-client-id', clientId),

  // Self-test mode (--selftest)
  onSelftestStart: (callback) => ipcRenderer.on('selftest-start', (_event, data) => callback(data)),
  selftestStatus: (status) => ipcRenderer.send('selftest-status', status),
  selftestLog: (entry) => ipcRenderer.send('selftest-log', entry),
  onSelftestFinished: (callback) => ipcRenderer.on('selftest-finished', (_event, data) => callback(data)),
  runDiagnostics: (minutes) => ipcRenderer.invoke('selftest-run', minutes),
  logAppend: (entry) => ipcRenderer.send('log-append', entry),
  openLogsFolder: () => ipcRenderer.invoke('open-logs-folder'),
  notify: (title, body) => ipcRenderer.send('notify', { title, body }),
  reportFarmState: (state) => ipcRenderer.send('farm-state', state),
  onResumeFarm: (callback) => ipcRenderer.on('resume-farm', (_event, data) => callback(data)),

  // App utilities
  openExternal: (url) => ipcRenderer.send('open-external', url),
  getAppVersion: () => ipcRenderer.invoke('get-app-version'),
  updateCheck: () => ipcRenderer.invoke('update-check'),
  updateDownload: () => ipcRenderer.invoke('update-download'),
  updateInstall: () => ipcRenderer.invoke('update-install'),
  onUpdateProgress: (callback) => ipcRenderer.on('update-progress', (_event, data) => callback(data)),
  getAutoLaunch: () => ipcRenderer.invoke('get-auto-launch'),
  setAutoLaunch: (opts) => ipcRenderer.invoke('set-auto-launch', opts)
})
