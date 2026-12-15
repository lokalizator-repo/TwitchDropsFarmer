const test = require('node:test');
const assert = require('node:assert/strict');
const { createProgressMonitor } = require('../src/progress-monitor');

const MIN = 60 * 1000;
const start = (m, now = 0) => m.startWatching({ channelId: '1', login: 'ours', campaignId: 'c', dropIds: ['d1', 'd2'], now });
const session = (channelId, name, minutes, dropID = 'dx') => ({ channel: { id: channelId, name }, dropID, currentMinutesWatched: minutes });

test('fresh stream gets a startup grace, then stalls without any credit', () => {
  const m = createProgressMonitor();
  start(m);
  m.recordCredit({ dropId: 'd1', minutes: 10, now: 0 }); // baseline, not a credit
  assert.equal(m.evaluate({ now: 2 * MIN }).state, 'starting');
  const v = m.evaluate({ now: 5 * MIN + 1 });
  assert.equal(v.state, 'stalled');
  assert.equal(v.reason, 'no-first-credit');
});

test('regular credits keep it ok; a gap longer than allowed stalls', () => {
  const m = createProgressMonitor({ gapMs: 3 * MIN });
  start(m);
  m.recordCredit({ dropId: 'd1', minutes: 10, now: 0 });
  assert.equal(m.recordCredit({ dropId: 'd1', minutes: 11, now: 1 * MIN }), 1);
  m.recordCredit({ dropId: 'd1', minutes: 12, now: 2 * MIN });
  assert.equal(m.evaluate({ now: 4 * MIN }).state, 'ok');
  const v = m.evaluate({ now: 5 * MIN + 1 });
  assert.equal(v.state, 'stalled');
  assert.equal(v.reason, 'credits-stopped');
});

test('minutes of drops outside the farmed campaign are ignored', () => {
  const m = createProgressMonitor();
  start(m);
  m.recordCredit({ dropId: 'other', minutes: 1, now: 0 });
  assert.equal(m.recordCredit({ dropId: 'other', minutes: 5, now: MIN }), 0);
  assert.equal(m.evaluate({ now: 6 * MIN }).state, 'stalled');
});

test('session on our channel counts as credit', () => {
  const m = createProgressMonitor();
  start(m);
  m.recordSession(session('1', 'ours', 20, 'd2'), 0);
  m.recordSession(session('1', 'ours', 21, 'd2'), MIN);
  assert.equal(m.evaluate({ now: 6 * MIN }).state, 'stalled', 'gap since 1 min > 3 min');
  assert.equal(m.evaluate({ now: 3 * MIN }).state, 'ok');
});

test('another channel gaining minutes = elsewhere, not a stall', () => {
  const m = createProgressMonitor();
  start(m);
  m.recordSession(session('9', 'someone', 5), 0);           // previous channel right after switch: ignored
  assert.equal(m.evaluate({ now: MIN }).state, 'starting');
  m.recordSession(session('9', 'someone', 6), 2 * MIN);     // it keeps gaining while we watch ours
  const v = m.evaluate({ now: 6 * MIN });
  assert.equal(v.state, 'elsewhere');
  assert.equal(v.channelLogin, 'someone');
  // our channel gets credited again: back to ok
  m.recordSession(session('1', 'ours', 30, 'd1'), 7 * MIN);
  m.recordSession(session('1', 'ours', 31, 'd1'), 8 * MIN);
  assert.equal(m.evaluate({ now: 8 * MIN }).state, 'ok');
});

test('nothing to earn pauses the check; stop resets', () => {
  const m = createProgressMonitor();
  start(m);
  assert.equal(m.evaluate({ now: 60 * MIN, nothingToEarn: true }).state, 'paused');
  m.stop();
  assert.equal(m.evaluate({ now: 60 * MIN }).state, 'idle');
});

test('our channel credited for another campaign: stalled early, before the grace ends', () => {
  const m = createProgressMonitor();
  start(m);
  m.recordSession(session('1', 'ours', 10, 'foreign'), 0);
  m.recordSession(session('1', 'ours', 11, 'foreign'), MIN);
  assert.equal(m.evaluate({ now: MIN }).state, 'starting', 'one gain is not enough');
  m.recordSession(session('1', 'ours', 12, 'foreign'), 2 * MIN);
  assert.equal(m.evaluate({ now: 2 * MIN }).state, 'starting', 'two gains are not enough');
  m.recordSession(session('1', 'ours', 13, 'foreign'), 3 * MIN);
  const v = m.evaluate({ now: 3 * MIN });
  assert.equal(v.state, 'stalled');
  assert.equal(v.reason, 'other-campaign');
});

test('foreign drop gains do not matter once our campaign gets credits', () => {
  const m = createProgressMonitor();
  start(m);
  m.recordCredit({ dropId: 'd1', minutes: 5, now: 0 });
  m.recordCredit({ dropId: 'd1', minutes: 6, now: MIN });
  m.recordSession(session('1', 'ours', 10, 'foreign'), MIN);
  m.recordSession(session('1', 'ours', 11, 'foreign'), 2 * MIN);
  m.recordSession(session('1', 'ours', 12, 'foreign'), 3 * MIN);
  assert.equal(m.evaluate({ now: 3 * MIN }).state, 'ok');
});
