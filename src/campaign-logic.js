/**
 * Pure campaign / drop logic shared by the renderer and the unit tests.
 * No DOM access and no global state: everything it needs comes in as arguments.
 * In the browser it is loaded with a plain <script> tag and exposes its functions
 * on `window`; in Node (tests) it is a CommonJS module.
 */
(function (root, factory) {
    const api = factory();
    if (typeof module === 'object' && module.exports) {
        module.exports = api;
    } else {
        Object.assign(root, api);
    }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
    'use strict';

    function escapeHtml(str) {
        if (str === null || str === undefined) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    /** A drop that needs subscriptions cannot be earned just by watching. */
    function isSubOnlyDrop(drop) {
        return (drop?.requiredSubs || 0) > 0;
    }

    /** Drops that can be earned by watching (sub-only drops removed). */
    function farmableDrops(drops) {
        return (drops || []).filter(d => d && !isSubOnlyDrop(d));
    }

    function isCampaignFinished(c, inventory) {
        if (!c || !c.timeBasedDrops || c.timeBasedDrops.length === 0) return true;

        const watchDrops = farmableDrops(c.timeBasedDrops);
        if (watchDrops.length === 0) return true;

        const ipCamp = inventory?.dropCampaignsInProgress?.find(ip => ip.id === c.id);
        if (ipCamp) {
            const allClaimedOrWatched = farmableDrops(ipCamp.timeBasedDrops).every(d =>
                d.self?.isClaimed === true ||
                (d.self?.currentMinutesWatched || 0) >= d.requiredMinutesWatched
            );
            if (allClaimedOrWatched) return true;
        }

        const eventDrops = inventory?.gameEventDrops || [];

        for (const drop of watchDrops) {
            if (drop.self?.isClaimed) continue;

            const benefitId = drop.benefitEdges?.[0]?.benefit?.id;
            const matchingReward = eventDrops.find(ed => ed.id === benefitId);

            if (matchingReward) {
                const awardedAt = new Date(matchingReward.lastAwardedAt);
                const dropStart = new Date(drop.startAt || c.startAt);
                const dropEnd = new Date(drop.endAt || c.endAt);
                if (awardedAt >= dropStart && awardedAt <= dropEnd) continue;
            }
            return false;
        }
        return true;
    }

    const NORMAL_DROP_TYPES = [null, undefined, 'GAME_DROP', 'DIRECT_ENTITLEMENT'];

    /**
     * Marks campaigns that are not "watch to get a game item" campaigns
     * (badges, emotes, sub-only rewards, 0-minute quests). Sets c._badgeReason / c._badgePaid.
     */
    function isCampaignBadgeOrQuest(c) {
        if (!c) return false;
        const allDrops = c.timeBasedDrops || [];
        const watchDrops = farmableDrops(allDrops);

        // Every reward needs a subscription: nothing to farm by watching.
        if (allDrops.length > 0 && watchDrops.length === 0) {
            c._badgeReason = 'Requires sub';
            c._badgePaid = true;
            return true;
        }

        for (const d of watchDrops) {
            for (const edge of (d.benefitEdges || [])) {
                const dt = edge.benefit?.distributionType;
                if (!NORMAL_DROP_TYPES.includes(dt)) {
                    c._badgeReason = dt;
                    c._badgePaid = false;
                    return true;
                }
            }
        }

        const totalMinutes = watchDrops.reduce((sum, d) => sum + (d.requiredMinutesWatched || 0), 0);
        if (watchDrops.length > 0 && totalMinutes === 0) {
            c._badgeReason = '0 min watch';
            c._badgePaid = false;
            return true;
        }

        return false;
    }

    function validateCampaign(c, inventory = null, now = new Date()) {
        if (!c) return { isValid: false, reason: 'No campaign data' };

        c.isBadgeOrQuest = isCampaignBadgeOrQuest(c);

        if (!c.timeBasedDrops || c.timeBasedDrops.length === 0) {
            return { isValid: false, reason: 'No time-based drops' };
        }

        if (c.status !== 'ACTIVE') {
            return { isValid: false, reason: `Status: ${c.status}` };
        }

        if (!c.game || !c.game.displayName) {
            return { isValid: false, reason: 'No game linked' };
        }

        const gameName = (c.game.displayName || '').toLowerCase();
        const badGames = ['just chatting', 'общение', 'irl'];
        if (badGames.some(bad => gameName.includes(bad)) && !c.isBadgeOrQuest) {
            return { isValid: false, reason: 'Just Chatting (badge-only)' };
        }

        const start = new Date(c.startAt);
        const end = new Date(c.endAt);

        if (now < new Date(start.getTime() - 5 * 60000)) return { isValid: false, reason: 'Not started yet' };
        if (now > new Date(end.getTime() + 5 * 60000)) return { isValid: false, reason: 'Already ended' };

        if (c.isBadgeOrQuest) {
            return { isValid: true, reason: 'OK' };
        }

        const watchDrops = farmableDrops(c.timeBasedDrops);
        if (watchDrops.length === 0) {
            return { isValid: false, reason: 'Requires subscription' };
        }

        const minutesLeft = (end.getTime() - now.getTime()) / (1000 * 60);

        if (inventory) {
            const ipCamp = inventory.dropCampaignsInProgress?.find(ip => ip.id === c.id);

            const canFinishSomething = watchDrops.some(drop => {
                if (drop.self?.isClaimed) return false;
                const ipDrop = ipCamp?.timeBasedDrops?.find(d => d.id === drop.id);
                const currentMins = ipDrop?.self?.currentMinutesWatched || drop.self?.currentMinutesWatched || 0;
                const remainingMins = (drop.requiredMinutesWatched || 0) - currentMins;
                return minutesLeft >= remainingMins;
            });

            if (!canFinishSomething) {
                return { isValid: false, reason: 'Impossible to complete (Too little time left)' };
            }
        } else if (minutesLeft < 5) {
            return { isValid: false, reason: 'Campaign ending in < 5m' };
        }

        const validDrops = watchDrops.filter(d => (d.requiredMinutesWatched || 0) > 0);
        if (validDrops.length === 0) {
            return { isValid: false, reason: 'All drops have 0 minutes requirement' };
        }

        return { isValid: true, reason: 'OK' };
    }

    /**
     * Sorts campaigns: games from the priority list first (in list order),
     * then by `secondary` ('viewers' = most viewers first, 'endDate' = ending soonest first).
     * Returns a new array.
     */
    // Twitch lets you claim a finished drop for a while after the campaign ends;
    // after that the inventory page shows no Claim button and the API refuses it.
    const CLAIM_GRACE_MS = 24 * 60 * 60 * 1000;

    function isDropClaimable(drop, campaign, now = new Date()) {
        const self = drop && drop.self;
        if (!self || self.isClaimed) return false;
        if ((self.currentMinutesWatched || 0) < (drop.requiredMinutesWatched || 0)) return false;
        const endStr = (campaign && campaign.endAt) || drop.endAt;
        if (endStr) {
            const end = new Date(endStr).getTime();
            if (!Number.isNaN(end) && now.getTime() > end + CLAIM_GRACE_MS) return false;
        }
        return true;
    }

    // claimDropRewards statuses that mean the reward is on the account
    function isClaimSuccessStatus(status) {
        return status === 'ELIGIBLE_FOR_ALL' || status === 'DROP_INSTANCE_ALREADY_CLAIMED';
    }

    // The game account must be linked on the publisher's site, or the rewards cannot be claimed
    function needsAccountLink(c) {
        return !!(c && c.accountLinkURL && c.self && c.self.isAccountConnected === false);
    }

    // Drops of a campaign gain minutes at the same time: what is left is the largest gap
    function remainingMinutes(c) {
        let left = 0;
        for (const d of farmableDrops(c && c.timeBasedDrops)) {
            if (d.self && d.self.isClaimed) continue;
            left = Math.max(left, (d.requiredMinutesWatched || 0) - ((d.self && d.self.currentMinutesWatched) || 0));
        }
        return left;
    }

    // Minutes to spare before the campaign ends if we farmed it now (lower = more urgent)
    function slackMinutes(c, now = new Date()) {
        const end = new Date(c && c.endAt).getTime();
        if (Number.isNaN(end)) return Infinity;
        return (end - now.getTime()) / 60000 - remainingMinutes(c);
    }

    /**
     * Can the campaign still be completed if farmed from now on without a break?
     * Drops of a campaign earn minutes at the same time, each one up to its own end (or the campaign's).
     *   state: 'done' | 'ok' | 'tight' (must start within TIGHT_SLACK_MIN) | 'partial' (only some
     *          rewards still fit) | 'impossible' (none fits any more)
     *   feasible / total: rewards that can still be earned / rewards left to earn
     *   startByMs: latest moment to start so that every feasible reward still fits
     */
    const TIGHT_SLACK_MIN = 6 * 60;
    function campaignFeasibility(c, now = new Date()) {
        const t = now.getTime();
        const campEnd = new Date(c && c.endAt).getTime();
        let total = 0;
        let feasible = 0;
        let minSlack = Infinity;
        for (const d of farmableDrops(c && c.timeBasedDrops)) {
            if (d.self && d.self.isClaimed) continue;
            const left = (d.requiredMinutesWatched || 0) - ((d.self && d.self.currentMinutesWatched) || 0);
            if (left <= 0) continue;
            total++;
            const dropEnd = new Date(d.endAt).getTime();
            const end = Math.min(Number.isNaN(campEnd) ? Infinity : campEnd, Number.isNaN(dropEnd) ? Infinity : dropEnd);
            const slack = (end - t) / 60000 - left;
            if (slack >= 0) {
                feasible++;
                minSlack = Math.min(minSlack, slack);
            }
        }
        let state = 'ok';
        if (total === 0) state = 'done';
        else if (feasible === 0) state = 'impossible';
        else if (feasible < total) state = 'partial';
        else if (minSlack < TIGHT_SLACK_MIN) state = 'tight';
        return { state, feasible, total, startByMs: Number.isFinite(minSlack) ? t + minSlack * 60000 : null };
    }

    /**
     * Should the farm leave the current campaign for a higher-ranked one?
     * A reward that is well under way is finished first (it would otherwise sit half done), unless
     * the other campaign would run out of time while waiting.
     *   STICKY_MAX_LEFT_MIN: "well under way" = at most this many minutes left, or half done
     */
    const STICKY_MAX_LEFT_MIN = 180;
    function shouldPreempt(current, candidate, now = new Date()) {
        const { drop } = pickTrackedDrop(current && current.timeBasedDrops);
        if (!drop) return { preempt: true, reason: 'nothing in progress' };
        const done = (drop.self && drop.self.currentMinutesWatched) || 0;
        const left = drop.requiredMinutesWatched - done;
        const underWay = done > 0 && (left <= STICKY_MAX_LEFT_MIN || done * 2 >= drop.requiredMinutesWatched);
        if (!underWay) return { preempt: true, reason: 'current reward barely started' };
        // Would the candidate still make it after we finish this reward (plus a margin)?
        if (slackMinutes(candidate, now) < left + 30) return { preempt: true, reason: 'the other campaign would run out of time' };
        return { preempt: false, drop, left };
    }

    /**
     * Farm order: priority list rank, then campaigns whose rewards can be claimed (account
     * linked or no link needed), then `secondary`:
     *   'smart'   - least time to spare first (ends soon and still needs many minutes)
     *   'endDate' - ends first
     *   'viewers' - most viewers
     */
    function sortCampaignsByPriority(list, savedList, secondary = 'viewers', now = new Date()) {
        const ranks = (savedList || []).map(s => String(s).toLowerCase());
        return (list || []).slice().sort((a, b) => {
            const indexA = ranks.indexOf(a.game?.displayName?.toLowerCase());
            const indexB = ranks.indexOf(b.game?.displayName?.toLowerCase());

            if (indexA !== -1 && indexB !== -1 && indexA !== indexB) return indexA - indexB;
            if (indexA !== -1 && indexB === -1) return -1;
            if (indexB !== -1 && indexA === -1) return 1;

            const linkA = needsAccountLink(a) ? 1 : 0;
            const linkB = needsAccountLink(b) ? 1 : 0;
            if (linkA !== linkB) return linkA - linkB;

            if (secondary === 'smart') {
                const d = slackMinutes(a, now) - slackMinutes(b, now);
                if (d !== 0 && !Number.isNaN(d)) return d;
            } else if (secondary === 'endDate') {
                return new Date(a.endAt) - new Date(b.endAt);
            }
            return (b.game?.viewersCount || 0) - (a.game?.viewersCount || 0);
        });
    }

    /**
     * Which drop's minutes should the stall detector watch?
     * Only drops that can still gain minutes: not claimed, not sub-only, not yet complete,
     * and not locked behind a previous drop (hasPreconditionsMet === false).
     *   drop            - the drop to watch (closest to completion), or null
     *   waitingForClaim - true when nothing can progress until a finished drop is claimed
     */
    function pickTrackedDrop(drops) {
        const watchDrops = farmableDrops(drops).filter(d => !d.self?.isClaimed && (d.requiredMinutesWatched || 0) > 0);
        const incomplete = watchDrops.filter(d => (d.self?.currentMinutesWatched || 0) < d.requiredMinutesWatched);
        const progressing = incomplete.filter(d => d.self?.hasPreconditionsMet !== false);

        if (progressing.length > 0) {
            const drop = progressing.reduce((best, d) => {
                const left = d.requiredMinutesWatched - (d.self?.currentMinutesWatched || 0);
                const bestLeft = best.requiredMinutesWatched - (best.self?.currentMinutesWatched || 0);
                return left < bestLeft ? d : best;
            });
            return { drop, waitingForClaim: false };
        }

        const hasUnclaimedComplete = watchDrops.some(d => (d.self?.currentMinutesWatched || 0) >= d.requiredMinutesWatched);
        return { drop: null, waitingForClaim: hasUnclaimedComplete || incomplete.length > 0 };
    }

    return {
        needsAccountLink,
        remainingMinutes,
        slackMinutes,
        isDropClaimable,
        isClaimSuccessStatus,
        escapeHtml,
        isSubOnlyDrop,
        farmableDrops,
        isCampaignFinished,
        isCampaignBadgeOrQuest,
        validateCampaign,
        sortCampaignsByPriority,
        pickTrackedDrop,
        campaignFeasibility,
        shouldPreempt
    };
});
