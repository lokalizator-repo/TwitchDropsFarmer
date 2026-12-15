const test = require('node:test');
const assert = require('node:assert');
const { parseSelftestArgs, computeVerdict, diffSnapshots, inventorySnapshot } = require('../src/selftest');

const playingProbe = (t) => ({ open: true, signedIn: true, video: { paused: false, currentTime: t } });
const base = (over = {}) => ({
  loggedInAs: 'me', elapsedMinutes: 10, inventoryChanges: [], dropSessionMaxGain: 0, wsProgressEvents: 0,
  samples: [{ status: { campaignId: 'c1' }, farmWindow: playingProbe(10) }, { status: { campaignId: 'c1' }, farmWindow: playingProbe(70) }],
  ...over
});

test('args: off without flag, defaults and clamping', () => {
  assert.strictEqual(parseSelftestArgs(['app']), null);
  assert.deepStrictEqual(parseSelftestArgs(['app', '--selftest']), { minutes: 10, mode: 'global', reportPath: null, crashUi: false });
  assert.strictEqual(parseSelftestArgs(['--selftest', '--selftest-crash-ui']).crashUi, true);
  assert.strictEqual(parseSelftestArgs(['--selftest', '--selftest-minutes=999']).minutes, 180);
  assert.strictEqual(parseSelftestArgs(['--selftest', '--selftest-mode=priority']).mode, 'priority');
});

test('verdict: minutes gained in inventory = farming', () => {
  const v = computeVerdict(base({ inventoryChanges: [{ from: 3, to: 12 }] }));
  assert.strictEqual(v.verdict, 'FARMING');
  assert.strictEqual(v.signedIn, true);
  assert.strictEqual(v.videoPlaying, true);
});

test('verdict: websocket progress alone = farming', () => {
  assert.strictEqual(computeVerdict(base({ wsProgressEvents: 2 })).farming, true);
});

test('verdict: guest watch window is named as the reason', () => {
  const guest = (t) => ({ open: true, signedIn: false, video: { paused: false, currentTime: t } });
  const v = computeVerdict(base({ samples: [{ status: { campaignId: 'c1' }, farmWindow: guest(0) }, { status: { campaignId: 'c1' }, farmWindow: guest(60) }] }));
  assert.strictEqual(v.verdict, 'NOT FARMING');
  assert.ok(v.reasons.some(r => r.includes('guest')));
});

test('verdict: paused video and no campaign are reported', () => {
  const paused = { open: true, signedIn: true, video: { paused: true, currentTime: 1 } };
  const v = computeVerdict(base({ samples: [{ status: null, farmWindow: paused }] }));
  assert.ok(v.reasons.some(r => r.includes('did not play')));
  assert.ok(v.reasons.some(r => r.includes('never selected a campaign')));
});

test('inventory diff: progress, claim and new drops', () => {
  const inv = (m, claimed) => ({ data: { currentUser: { inventory: { dropCampaignsInProgress: [{ id: 'c', game: { displayName: 'G' }, timeBasedDrops: [{ id: 'd', name: 'D', requiredMinutesWatched: 60, self: { currentMinutesWatched: m, isClaimed: claimed } }] }] } } } });
  assert.deepStrictEqual(diffSnapshots(inventorySnapshot(inv(5, false)), inventorySnapshot(inv(5, false))), []);
  const up = diffSnapshots(inventorySnapshot(inv(5, false)), inventorySnapshot(inv(9, false)));
  assert.strictEqual(up[0].to - up[0].from, 4);
  assert.strictEqual(diffSnapshots(inventorySnapshot(inv(60, false)), inventorySnapshot(inv(60, true)))[0].claimedDuringTest, true);
  assert.strictEqual(diffSnapshots({}, inventorySnapshot(inv(2, false)))[0].newInInventory, true);
});

test('computeVerdict: crash test needs minutes after the crash', () => {
  const { computeVerdict } = require('../src/selftest');
  const base = {
    loggedInAs: 'x', elapsedMinutes: 10, inventoryChanges: [], wsProgressEvents: 0, dropSessionMaxGain: 4,
    uiCrashAt: '2026-12-15T10:05:00.000Z'
  };
  const s = (t, m) => ({ t, status: { campaignId: 'c' }, dropSession: { dropId: 'd', minutes: m } });
  const resumed = computeVerdict({ ...base, samples: [s('2026-12-15T10:01:00.000Z', 1), s('2026-12-15T10:06:00.000Z', 5), s('2026-12-15T10:09:00.000Z', 8)] });
  assert.equal(resumed.farming, true);
  assert.equal(resumed.crashRecovered, true);
  const dead = computeVerdict({ ...base, samples: [s('2026-12-15T10:01:00.000Z', 1), s('2026-12-15T10:06:00.000Z', 5), s('2026-12-15T10:09:00.000Z', 5)] });
  assert.equal(dead.farming, false);
  assert.match(dead.reasons.join(' '), /UI process was killed/);
});
