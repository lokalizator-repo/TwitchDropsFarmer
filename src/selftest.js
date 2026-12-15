/**
 * Self-test: run the farm for a fixed time and write a report saying whether drops
 * really progress, and if not, why.
 *
 *   "Twitch Drops Farmer PRO.exe" --selftest [--selftest-minutes=10] [--selftest-mode=global|priority]
 *                                 [--selftest-report=C:\path\report.json]
 *
 * Uses the account saved in the normal profile (log in once in the app beforehand).
 * Exit code: 0 = farming confirmed, 2 = not farming, 3 = could not run (no login etc.).
 */
const fs = require('fs');
const path = require('path');

function argValue(argv, name) {
  const prefix = `--${name}=`;
  const hit = argv.find(a => a.startsWith(prefix));
  return hit ? hit.substring(prefix.length) : null;
}

function parseSelftestArgs(argv) {
  if (!argv.includes('--selftest')) return null;
  const minutes = Math.max(1, Math.min(180, parseFloat(argValue(argv, 'selftest-minutes')) || 10));
  const mode = argValue(argv, 'selftest-mode') === 'priority' ? 'priority' : 'global';
  // (interactive runs from the UI pass mode null: keep the user's current mode)
  // --selftest-crash-ui: kill the UI process halfway and check that farming comes back
  return { minutes, mode, reportPath: argValue(argv, 'selftest-report'), crashUi: argv.includes('--selftest-crash-ui') };
}

/** dropId -> progress, from the Inventory query */
function inventorySnapshot(inv) {
  const map = {};
  const campaigns = inv?.data?.currentUser?.inventory?.dropCampaignsInProgress || [];
  for (const c of campaigns) {
    for (const d of (c.timeBasedDrops || [])) {
      map[d.id] = {
        campaignId: c.id,
        game: c.game?.displayName || '',
        drop: d.name || d.benefitEdges?.[0]?.benefit?.name || d.id,
        minutes: d.self?.currentMinutesWatched || 0,
        required: d.requiredMinutesWatched || 0,
        claimed: !!d.self?.isClaimed
      };
    }
  }
  return map;
}

function diffSnapshots(before, after) {
  const changes = [];
  for (const [id, a] of Object.entries(after)) {
    const b = before[id];
    const fromMin = b ? b.minutes : 0;
    if (a.minutes > fromMin || (a.claimed && !(b && b.claimed))) {
      changes.push({ dropId: id, game: a.game, drop: a.drop, from: fromMin, to: a.minutes, required: a.required, claimedDuringTest: a.claimed && !(b && b.claimed), newInInventory: !b });
    }
  }
  return changes;
}

/**
 * Pure verdict from what was collected (unit-tested).
 */
function computeVerdict(r) {
  const reasons = [];
  const inventoryGain = r.inventoryChanges.some(c => c.to > c.from);
  const sessionGain = r.dropSessionMaxGain > 0;
  const wsGain = r.wsProgressEvents > 0;
  const farming = inventoryGain || sessionGain || wsGain;

  const probes = r.samples.map(s => s.farmWindow).filter(p => p && p.open);
  const anySignedIn = probes.some(p => p.signedIn === true);
  const anyGuest = probes.some(p => p.signedIn === false);
  const playing = (() => {
    const times = probes.filter(p => p.video && !p.video.paused).map(p => p.video.currentTime);
    return times.length >= 2 && Math.max(...times) - Math.min(...times) > 5;
  })();

  if (!r.loggedInAs) reasons.push('No saved Twitch login: open the app and log in once.');
  if (!r.samples.some(s => s.status && s.status.campaignId)) reasons.push('The farm never selected a campaign (no eligible campaigns for this mode / filters).');
  if (!probes.length) reasons.push('The hidden watch window never opened (no live streamer found).');
  if (anyGuest && !anySignedIn) reasons.push('The watch window was a guest (not signed in): Twitch does not credit drops to guests.');
  if (probes.length && !playing) reasons.push('The video in the watch window did not play (paused, gated or not loading).');
  if (probes.some(p => p.contentGate)) reasons.push('A content-warning gate was shown on the stream.');
  if (r.elapsedMinutes < 5 && !farming) reasons.push('Run was shorter than 5 minutes: Twitch credits minutes with a delay, run longer.');
  if (!farming && !reasons.length) reasons.push('Everything looked fine but Twitch did not add minutes: the channel may not be eligible for this campaign.');

  // Crash test: minutes must keep growing after the UI process was killed
  let crashRecovered;
  if (r.uiCrashAt) {
    const after = r.samples.filter(s => s.t > r.uiCrashAt && s.dropSession);
    const byDrop = {};
    for (const s of after) (byDrop[s.dropSession.dropId] = byDrop[s.dropSession.dropId] || []).push(s.dropSession.minutes || 0);
    crashRecovered = Object.values(byDrop).some(m => Math.max(...m) > Math.min(...m));
    if (!crashRecovered) reasons.push('After the UI process was killed, no more minutes were credited (farm did not resume).');
  }
  const ok = farming && crashRecovered !== false;
  return { farming: ok, verdict: ok ? 'FARMING' : 'NOT FARMING', signedIn: anySignedIn, videoPlaying: playing, crashRecovered, reasons: ok ? [] : reasons };
}

function formatSummary(report) {
  const v = report.verdict;
  const lines = [];
  lines.push(`SELFTEST ${v.verdict} (${report.elapsedMinutes.toFixed(1)} min, mode ${report.mode}, account ${report.loggedInAs || '-'})`);
  const last = [...report.samples].reverse().find(s => s.status && s.status.campaignId);
  if (last) lines.push(`Farmed: ${last.status.game || '?'} on @${last.status.channelLogin || '?'}`);
  lines.push(`Watch window signed in: ${v.signedIn ? 'yes' : 'no/unknown'}; video playing: ${v.videoPlaying ? 'yes' : 'no'}`);
  if (report.uiCrashAt) lines.push(`UI crash test: killed at ${report.uiCrashAt}; farming resumed and credited: ${v.crashRecovered ? 'yes' : 'NO'}`);
  lines.push(`Inventory changes: ${report.inventoryChanges.length ? report.inventoryChanges.map(c => `${c.game} / ${c.drop}: ${c.from} -> ${c.to} of ${c.required} min${c.claimedDuringTest ? ' (claimed)' : ''}`).join('; ') : 'none'}`);
  lines.push(`Current drop session gain: ${report.dropSessionMaxGain} min; WebSocket progress events: ${report.wsProgressEvents}`);
  if (report.inventoryRequests !== undefined) lines.push(`App inventory requests: ${report.inventoryRequests}`);
  for (const r of v.reasons) lines.push(`- ${r}`);
  return lines.join('\n');
}

/**
 * ctx: { app, gql, buildHeaders, readStoredTokens, probeFarmWindow, captureFarmWindow, sendToMain, ipcMain, stopFarm, userDataDir }
 */
function createSelftest(ctx, opts) {
  const startedAt = Date.now();
  const report = {
    startedAt: new Date(startedAt).toISOString(),
    mode: opts.mode || 'current',
    plannedMinutes: opts.minutes,
    loggedInAs: null,
    samples: [],
    rendererLog: [],
    wsProgressEvents: 0,
    wsEvents: [],
    dropSessionMaxGain: 0,
    inventoryBefore: null,
    inventoryAfter: null,
    inventoryChanges: [],
    errors: []
  };
  let latestStatus = null;
  let sessionFirst = {};
  let finished = false;
  let tokens = null;
  const log = (m) => console.log(`[SELFTEST] ${m}`);

  const onStatus = (_e, status) => { latestStatus = status; };
  const onLog = (_e, entry) => {
    if (report.rendererLog.length < 2000) report.rendererLog.push({ t: new Date().toISOString(), ...entry });
  };
  ctx.ipcMain.on('selftest-status', onStatus);
  ctx.ipcMain.on('selftest-log', onLog);

  async function fetchInventory() {
    const res = await ctx.gql.execute('Inventory', {}, ctx.buildHeaders(tokens));
    if (res.error) {
      report.errors.push(`Inventory: ${res.error}`);
      return null;
    }
    return inventorySnapshot(res);
  }

  async function sample() {
    const s = { t: new Date().toISOString(), status: latestStatus };
    try {
      s.farmWindow = await ctx.probeFarmWindow();
    } catch (e) {
      s.farmWindow = { error: e.message };
    }
    if (latestStatus && latestStatus.channelId) {
      try {
        const res = await ctx.gql.execute('DropCurrentSessionContext', { channelID: String(latestStatus.channelId), channelLogin: latestStatus.channelLogin || '' }, ctx.buildHeaders(tokens), { arrayWrap: true });
        const dcs = (Array.isArray(res) ? res[0] : res)?.data?.currentUser?.dropCurrentSession;
        if (dcs && dcs.dropID) {
          s.dropSession = { dropId: dcs.dropID, minutes: dcs.currentMinutesWatched, required: dcs.requiredMinutesWatched };
          if (!(dcs.dropID in sessionFirst)) sessionFirst[dcs.dropID] = dcs.currentMinutesWatched || 0;
          report.dropSessionMaxGain = Math.max(report.dropSessionMaxGain, (dcs.currentMinutesWatched || 0) - sessionFirst[dcs.dropID]);
        }
      } catch (e) {
        report.errors.push(`DropCurrentSession: ${e.message}`);
      }
    }
    report.samples.push(s);
    const fw = s.farmWindow || {};
    log(`t+${((Date.now() - startedAt) / 60000).toFixed(1)}m game=${latestStatus?.game || '-'} verdict=${latestStatus?.farmVerdict?.state || '-'} channel=${latestStatus?.channelLogin || '-'} signedIn=${fw.signedIn} video=${fw.video ? (fw.video.paused ? 'paused' : Math.round(fw.video.currentTime) + 's') : '-'} session=${s.dropSession ? s.dropSession.minutes + '/' + s.dropSession.required : '-'} ws=${report.wsProgressEvents}`);
  }

  async function finish() {
    if (finished) return;
    finished = true;
    clearInterval(sampleTimer);
    let screenshot = null;
    try {
      await sample();
      screenshot = await ctx.captureFarmWindow().catch(() => null);
      if (tokens) report.inventoryAfter = await fetchInventory();
    } catch (e) {
      report.errors.push(`final: ${e.message}`);
    }
    report.elapsedMinutes = (Date.now() - startedAt) / 60000;
    if (ctx.inventoryRequests) report.inventoryRequests = ctx.inventoryRequests();
    report.inventoryChanges = (report.inventoryBefore && report.inventoryAfter) ? diffSnapshots(report.inventoryBefore, report.inventoryAfter) : [];
    report.verdict = computeVerdict(report);
    report.summary = formatSummary(report);

    const dir = path.join(ctx.userDataDir, 'selftest');
    const stamp = new Date().toISOString().replace(/[:.]/g, '-');
    const files = [opts.reportPath || path.join(dir, `report-${stamp}.json`)];
    ctx.ipcMain.removeListener('selftest-status', onStatus);
    ctx.ipcMain.removeListener('selftest-log', onLog);
    for (const file of files) {
      try {
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, JSON.stringify(report, null, 2), 'utf8');
        fs.writeFileSync(file.replace(/\.json$/i, '') + '.txt', report.summary + '\n', 'utf8');
        if (screenshot && screenshot.length) fs.writeFileSync(file.replace(/\.json$/i, '') + '.png', screenshot);
        log(`report written: ${file}`);
      } catch (e) {
        log(`could not write report ${file}: ${e.message}`);
      }
    }
    console.log(report.summary.split('\n').map(l => `[SELFTEST] ${l}`).join('\n'));
    if (opts.interactive) {
      // Started from the settings page: keep farming, just hand over the result
      ctx.onFinish(report, files[0].replace(/\.json$/i, '') + '.txt');
      return;
    }
    ctx.stopFarm();
    const code = !report.loggedInAs ? 3 : (report.verdict.farming ? 0 : 2);
    setTimeout(() => ctx.app.exit(code), 500);
  }

  let sampleTimer = null;

  async function start() {
    log(`starting: ${opts.minutes} min, mode ${opts.mode}`);
    tokens = await ctx.readStoredTokens();
    if (!tokens || !tokens.auth) {
      report.errors.push('No saved login');
      return finish();
    }
    const user = await ctx.gql.execute('GetUserInfo', {}, ctx.buildHeaders(tokens));
    report.loggedInAs = user?.data?.currentUser?.login || null;
    if (!report.loggedInAs) {
      report.errors.push(`GetUserInfo: ${user?.error || 'no user'}`);
      return finish();
    }
    log(`account: ${report.loggedInAs}`);
    report.inventoryBefore = await fetchInventory();

    ctx.sendToMain('selftest-start', { mode: opts.mode });
    sampleTimer = setInterval(() => { sample().catch(e => report.errors.push(e.message)); }, 30000);
    setTimeout(finish, opts.minutes * 60000);
    if (opts.crashUi && ctx.crashUi) {
      setTimeout(() => {
        report.uiCrashAt = new Date().toISOString();
        log('killing the UI process (crash test)');
        latestStatus = null;
        ctx.crashUi();
      }, opts.minutes * 60000 / 2);
    }
  }

  return {
    start,
    finish,
    get mode() { return opts.mode; },
    onWsProgress(data) {
      report.wsProgressEvents++;
      if (report.wsEvents.length < 200) report.wsEvents.push({ t: new Date().toISOString(), dropId: data.dropId, current: data.currentProgress, required: data.requiredProgress });
    }
  };
}

module.exports = { parseSelftestArgs, createSelftest, computeVerdict, diffSnapshots, inventorySnapshot, formatSummary };
