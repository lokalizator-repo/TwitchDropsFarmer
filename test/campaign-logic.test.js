const { test } = require('node:test');
const assert = require('node:assert/strict');
const {
  escapeHtml, validateCampaign, isCampaignFinished, isCampaignBadgeOrQuest,
  sortCampaignsByPriority, pickTrackedDrop, campaignFeasibility, shouldPreempt
} = require('../src/campaign-logic');

const NOW = new Date('2026-06-15T12:00:00Z');

function drop(id, mins, opts = {}) {
  return {
    id,
    name: `Drop ${id}`,
    requiredMinutesWatched: mins,
    requiredSubs: opts.subs || 0,
    benefitEdges: [{ benefit: { id: `b-${id}`, name: `Reward ${id}`, distributionType: opts.type || 'DIRECT_ENTITLEMENT' } }],
    self: { currentMinutesWatched: opts.watched || 0, isClaimed: !!opts.claimed, hasPreconditionsMet: opts.pre ?? true, dropInstanceID: opts.instance }
  };
}

function campaign(drops, extra = {}) {
  return {
    id: extra.id || 'camp-1',
    status: 'ACTIVE',
    name: 'Test campaign',
    startAt: '2026-06-01T00:00:00Z',
    endAt: '2026-06-30T00:00:00Z',
    game: { id: '1', displayName: extra.game || 'Some Game', viewersCount: extra.viewers || 100 },
    timeBasedDrops: drops,
    ...extra.fields
  };
}

test('escapeHtml neutralises markup from Twitch data', () => {
  assert.equal(escapeHtml('<img src=x onerror=alert(1)>'), '&lt;img src=x onerror=alert(1)&gt;');
  assert.equal(escapeHtml(`"'&`), '&quot;&#39;&amp;');
  assert.equal(escapeHtml(null), '');
  assert.equal(escapeHtml(0), '0');
});

test('a campaign with one sub-only drop is still farmable by watching', () => {
  const c = campaign([drop('a', 60), drop('b', 120), drop('sub', 0, { subs: 1 })]);
  assert.equal(isCampaignBadgeOrQuest(c), false);
  assert.deepEqual(validateCampaign(c, null, NOW), { isValid: true, reason: 'OK' });
});

test('a campaign where every drop needs a sub is a paid badge campaign', () => {
  const c = campaign([drop('s1', 0, { subs: 1 }), drop('s2', 30, { subs: 2 })]);
  assert.equal(isCampaignBadgeOrQuest(c), true);
  assert.equal(c._badgePaid, true);
  assert.equal(validateCampaign(c, null, NOW).isValid, true); // valid as a badge campaign...
  assert.equal(c.isBadgeOrQuest, true);                         // ...but not a watch campaign
});

test('isCampaignFinished ignores sub-only drops', () => {
  const c = campaign([drop('a', 60, { claimed: true }), drop('sub', 30, { subs: 1 })]);
  assert.equal(isCampaignFinished(c, null), true);

  const inv = { dropCampaignsInProgress: [{ id: 'camp-1', timeBasedDrops: [drop('a', 60, { watched: 60 }), drop('sub', 30, { subs: 1 })] }] };
  const c2 = campaign([drop('a', 60), drop('sub', 30, { subs: 1 })]);
  assert.equal(isCampaignFinished(c2, inv), true);
});

test('isCampaignFinished: unclaimed unwatched drop keeps it open', () => {
  const c = campaign([drop('a', 60, { claimed: true }), drop('b', 120)]);
  assert.equal(isCampaignFinished(c, { dropCampaignsInProgress: [], gameEventDrops: [] }), false);
});

test('validateCampaign rejects ended, not started and impossible campaigns', () => {
  assert.equal(validateCampaign(campaign([drop('a', 60)], { fields: { endAt: '2026-06-10T00:00:00Z' } }), null, NOW).reason, 'Already ended');
  assert.equal(validateCampaign(campaign([drop('a', 60)], { fields: { startAt: '2026-07-01T00:00:00Z', endAt: '2026-07-30T00:00:00Z' } }), null, NOW).reason, 'Not started yet');
  const short = campaign([drop('a', 600)], { fields: { endAt: '2026-06-15T13:00:00Z' } });
  assert.equal(validateCampaign(short, { dropCampaignsInProgress: [] }, NOW).reason, 'Impossible to complete (Too little time left)');
});

test('stall tracking skips a drop that is at 100% but not claimed', () => {
  const drops = [drop('first', 60, { watched: 60 }), drop('second', 120, { watched: 75 })];
  const { drop: tracked, waitingForClaim } = pickTrackedDrop(drops);
  assert.equal(tracked.id, 'second');
  assert.equal(waitingForClaim, false);
});

test('stall tracking pauses when only claimable or locked drops are left', () => {
  // first is done but unclaimed, second only starts after first is claimed
  const drops = [drop('first', 60, { watched: 60 }), drop('second', 120, { watched: 0, pre: false })];
  const res = pickTrackedDrop(drops);
  assert.equal(res.drop, null);
  assert.equal(res.waitingForClaim, true);
});

test('stall tracking ignores claimed and sub-only drops', () => {
  const drops = [drop('a', 60, { claimed: true, watched: 60 }), drop('s', 30, { subs: 1 }), drop('b', 90, { watched: 10 })];
  assert.equal(pickTrackedDrop(drops).drop.id, 'b');
  assert.deepEqual(pickTrackedDrop([]), { drop: null, waitingForClaim: false });
});

test('sortCampaignsByPriority: priority list first, then viewers or end date', () => {
  const a = campaign([], { id: 'a', game: 'Alpha', viewers: 10, fields: { endAt: '2026-06-20T00:00:00Z' } });
  const b = campaign([], { id: 'b', game: 'Beta', viewers: 500, fields: { endAt: '2026-06-25T00:00:00Z' } });
  const c = campaign([], { id: 'c', game: 'Gamma', viewers: 50, fields: { endAt: '2026-06-18T00:00:00Z' } });
  const d = campaign([], { id: 'd', game: 'Delta', viewers: 5, fields: { endAt: '2026-06-28T00:00:00Z' } });

  const byViewers = sortCampaignsByPriority([a, b, c, d], ['delta', 'alpha'], 'viewers').map(x => x.id);
  assert.deepEqual(byViewers, ['d', 'a', 'b', 'c']);

  const byEnd = sortCampaignsByPriority([a, b, c, d], [], 'endDate').map(x => x.id);
  assert.deepEqual(byEnd, ['c', 'a', 'b', 'd']);
});

test('isDropClaimable: finished, unclaimed and within 24h of the campaign end', () => {
  const { isDropClaimable } = require('../src/campaign-logic');
  const now = new Date('2026-12-15T10:00:00Z');
  const drop = (m, claimed) => ({ requiredMinutesWatched: 60, self: { currentMinutesWatched: m, isClaimed: claimed } });
  assert.strictEqual(isDropClaimable(drop(60, false), { endAt: '2026-12-20T00:00:00Z' }, now), true);
  assert.strictEqual(isDropClaimable(drop(30, false), { endAt: '2026-12-20T00:00:00Z' }, now), false);
  assert.strictEqual(isDropClaimable(drop(60, true), { endAt: '2026-12-20T00:00:00Z' }, now), false);
  assert.strictEqual(isDropClaimable(drop(60, false), { endAt: '2026-12-15T00:00:00Z' }, now), true, 'ended 10h ago: still claimable');
  assert.strictEqual(isDropClaimable(drop(60, false), { endAt: '2026-12-11T14:59:59Z' }, now), false, 'expired days ago');
});

test('isClaimSuccessStatus', () => {
  const { isClaimSuccessStatus } = require('../src/campaign-logic');
  assert.ok(isClaimSuccessStatus('ELIGIBLE_FOR_ALL'));
  assert.ok(isClaimSuccessStatus('DROP_INSTANCE_ALREADY_CLAIMED'));
  assert.ok(!isClaimSuccessStatus(undefined));
  assert.ok(!isClaimSuccessStatus('DROP_INSTANCE_NOT_FOUND'));
});

test('needsAccountLink, remainingMinutes, slackMinutes', () => {
  const { needsAccountLink, remainingMinutes, slackMinutes } = require('../src/campaign-logic');
  assert.equal(needsAccountLink({ accountLinkURL: 'https://x', self: { isAccountConnected: false } }), true);
  assert.equal(needsAccountLink({ accountLinkURL: 'https://x', self: { isAccountConnected: true } }), false);
  assert.equal(needsAccountLink({ accountLinkURL: 'https://x' }), false, 'unknown is not flagged');
  const c = { endAt: '2026-12-15T12:00:00Z', timeBasedDrops: [
    { requiredMinutesWatched: 60, self: { currentMinutesWatched: 50 } },
    { requiredMinutesWatched: 180, self: { currentMinutesWatched: 50 } },
    { requiredMinutesWatched: 240, self: { currentMinutesWatched: 240, isClaimed: true } },
    { requiredMinutesWatched: 0, requiredSubs: 1 }
  ] };
  assert.equal(remainingMinutes(c), 130);
  assert.equal(slackMinutes(c, new Date('2026-12-15T09:00:00Z')), 180 - 130);
});

test('sortCampaignsByPriority: rank, then linked first, then least slack', () => {
  const now = new Date('2026-12-15T00:00:00Z');
  const camp = (id, game, endH, need, linked = true, viewers = 0) => ({
    id, endAt: new Date(now.getTime() + endH * 3600e3).toISOString(),
    accountLinkURL: 'https://x', self: { isAccountConnected: linked },
    game: { displayName: game, viewersCount: viewers },
    timeBasedDrops: [{ requiredMinutesWatched: need, self: { currentMinutesWatched: 0 } }]
  });
  const list = [
    camp('relaxed', 'A', 240, 60),
    camp('urgent', 'B', 5, 240),
    camp('unlinked-urgent', 'C', 4, 230, false),
    camp('ranked', 'D', 900, 60)
  ];
  const order = sortCampaignsByPriority(list, ['D'], 'smart', now).map(c => c.id);
  assert.deepEqual(order, ['ranked', 'urgent', 'relaxed', 'unlinked-urgent']);
});

test('campaignFeasibility: ok, tight, partial, impossible, done', () => {
  // ends 2026-06-30, now 2026-06-15: plenty of time
  assert.equal(campaignFeasibility(campaign([drop('a', 120)]), NOW).state, 'ok');
  const soon = (drops) => campaign(drops, { fields: { endAt: '2026-06-15T16:00:00Z' } }); // 4 h left
  assert.equal(campaignFeasibility(soon([drop('a', 120)]), NOW).state, 'tight');
  const p = campaignFeasibility(soon([drop('a', 120), drop('b', 600)]), NOW);
  assert.deepEqual([p.state, p.feasible, p.total], ['partial', 1, 2]);
  assert.equal(campaignFeasibility(soon([drop('a', 600)]), NOW).state, 'impossible');
  // progress counts: 600 needed, 500 done -> 100 left fits in 4 h
  assert.equal(campaignFeasibility(soon([drop('a', 600, { watched: 500 })]), NOW).state, 'tight');
  assert.equal(campaignFeasibility(campaign([drop('a', 60, { claimed: true })]), NOW).state, 'done');
  // a drop with its own earlier end
  const own = drop('a', 300);
  own.endAt = '2026-06-15T13:00:00Z';
  assert.equal(campaignFeasibility(campaign([own]), NOW).state, 'impossible');
});

test('shouldPreempt: finish a reward that is well under way', () => {
  const far = campaign([drop('x', 600)], { id: 'cand', fields: { endAt: '2026-07-05T00:00:00Z' } });
  // 102 of 180 done: keep it
  assert.equal(shouldPreempt(campaign([drop('a', 180, { watched: 102 })]), far, NOW).preempt, false);
  // barely started 4 h reward: switch
  assert.equal(shouldPreempt(campaign([drop('a', 240, { watched: 5 })]), far, NOW).preempt, true);
  // nothing watched: switch
  assert.equal(shouldPreempt(campaign([drop('a', 180)]), far, NOW).preempt, true);
  // the other campaign ends in 2 h and needs 100 min: it cannot wait for 78 more minutes
  const urgent = campaign([drop('x', 100)], { id: 'u', fields: { endAt: '2026-06-15T14:00:00Z' } });
  assert.equal(shouldPreempt(campaign([drop('a', 180, { watched: 102 })]), urgent, NOW).preempt, true);
});
