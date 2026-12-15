/**
 * Decides from Twitch's own data whether the stream being watched earns drop minutes.
 *
 * Sources of "credit" (a drop of the farmed campaign gaining minutes):
 *  - PubSub drop-progress events (real time),
 *  - the Inventory query,
 *  - DropCurrentSession, which also says WHICH channel Twitch is crediting right now.
 *
 * Verdicts:
 *  - 'starting'  : just switched stream, Twitch needs a minute or two before the first credit
 *  - 'ok'        : minutes are coming in
 *  - 'elsewhere' : Twitch credits another channel on this account (another device / app is watching).
 *                  Not the streamer's fault: no blacklist.
 *  - 'paused'    : nothing in the campaign can gain minutes (finished drops wait for a claim)
 *  - 'stalled'   : no credit for longer than allowed, or our channel is credited for another
 *                  campaign's drop and never for ours: try another streamer
 *
 * Works in Node (tests) and in the renderer (global `createProgressMonitor`).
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

    const DEFAULTS = {
        // First credit on a freshly opened stream usually arrives after 1-3 minutes
        startupGraceMs: 5 * 60 * 1000,
        // Once credits flow they come every ~60 s; this is the allowed gap
        gapMs: 3 * 60 * 1000,
        // How long another channel must keep gaining minutes before we call it "elsewhere"
        elsewhereConfirmMs: 0
    };

    function createProgressMonitor(options = {}) {
        const cfg = { ...DEFAULTS, ...options };
        let watch = null;

        function startWatching({ channelId, login, campaignId, dropIds, now = Date.now() }) {
            watch = {
                channelId: channelId ? String(channelId) : null,
                login: login || null,
                campaignId: campaignId || null,
                dropIds: new Set(dropIds || []),
                startedAt: now,
                lastCreditAt: null,
                credits: 0,
                minutes: new Map(),         // dropId -> highest minutes seen
                elsewhere: null,            // { channelId, login, minutes, since, gainedAt }
                foreignGains: 0,            // our channel credited for a drop outside the campaign
                lastSession: null
            };
        }

        function stop() {
            watch = null;
        }

        function setGap(ms) {
            if (Number.isFinite(ms) && ms > 0) cfg.gapMs = ms;
        }

        /** A drop reports `minutes`. Returns the gain (0 when nothing new). */
        function recordCredit({ dropId, minutes, now = Date.now() }) {
            if (!watch || !dropId || !Number.isFinite(minutes)) return 0;
            if (watch.dropIds.size && !watch.dropIds.has(dropId)) return 0;
            const prev = watch.minutes.get(dropId);
            watch.minutes.set(dropId, Math.max(prev ?? minutes, minutes));
            if (prev === undefined || minutes <= prev) return 0;
            watch.lastCreditAt = now;
            watch.credits++;
            watch.elsewhere = null;
            return minutes - prev;
        }

        /** DropCurrentSession result: { channel: {id, name}, dropID, currentMinutesWatched }. Returns the gain on our channel. */
        function recordSession(session, now = Date.now()) {
            if (!watch || !session) return 0;
            const chId = session.channel?.id ? String(session.channel.id) : null;
            const mins = Number(session.currentMinutesWatched);
            const prev = watch.lastSession;
            watch.lastSession = { channelId: chId, login: session.channel?.name || null, dropId: session.dropID, minutes: mins, at: now };

            if (chId && watch.channelId && chId === watch.channelId) {
                if (watch.dropIds.size && !watch.dropIds.has(session.dropID)) {
                    if (prev && prev.channelId === chId && prev.dropId === session.dropID && mins > prev.minutes) watch.foreignGains++;
                    return 0;
                }
                return recordCredit({ dropId: session.dropID, minutes: mins, now });
            }
            // Another channel is being credited. Only count it once it gains minutes while we
            // watch ours: right after a switch the session still names the previous channel.
            if (chId && prev && prev.channelId === chId && prev.dropId === session.dropID && mins > prev.minutes) {
                const e = watch.elsewhere && watch.elsewhere.channelId === chId ? watch.elsewhere : { channelId: chId, login: session.channel?.name || null, since: now };
                e.minutes = mins;
                e.gainedAt = now;
                watch.elsewhere = e;
            }
            return 0;
        }

        function evaluate({ now = Date.now(), nothingToEarn = false } = {}) {
            if (!watch) return { state: 'idle' };
            if (nothingToEarn) return { state: 'paused' };

            if (watch.elsewhere && now - watch.elsewhere.since >= cfg.elsewhereConfirmMs &&
                (!watch.lastCreditAt || watch.elsewhere.gainedAt > watch.lastCreditAt)) {
                return { state: 'elsewhere', channelLogin: watch.elsewhere.login, channelId: watch.elsewhere.channelId };
            }

            if (!watch.lastCreditAt) {
                // Twitch credits this channel, but for another campaign: ours is not coming
                if (watch.foreignGains >= 3) {
                    return { state: 'stalled', reason: 'other-campaign', waitedSec: Math.round((now - watch.startedAt) / 1000), dropId: watch.lastSession?.dropId };
                }
                const deadline = watch.startedAt + Math.max(cfg.startupGraceMs, cfg.gapMs);
                if (now < deadline) return { state: 'starting', secondsLeft: Math.ceil((deadline - now) / 1000) };
                return { state: 'stalled', reason: 'no-first-credit', waitedSec: Math.round((now - watch.startedAt) / 1000) };
            }

            const deadline = watch.lastCreditAt + cfg.gapMs;
            if (now < deadline) {
                return { state: 'ok', secondsLeft: Math.ceil((deadline - now) / 1000), sinceCreditSec: Math.round((now - watch.lastCreditAt) / 1000) };
            }
            return { state: 'stalled', reason: 'credits-stopped', waitedSec: Math.round((now - watch.lastCreditAt) / 1000) };
        }

        return {
            startWatching, stop, setGap, recordCredit, recordSession, evaluate,
            get watching() { return watch ? { channelId: watch.channelId, login: watch.login, campaignId: watch.campaignId, credits: watch.credits } : null; }
        };
    }

    return { createProgressMonitor };
});
