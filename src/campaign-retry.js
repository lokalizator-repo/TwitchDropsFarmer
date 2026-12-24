function createCampaignRetry({ refresh, exhausted, schedule = setTimeout, cancel = clearTimeout }) {
    let phase = 'idle';
    let timer;
    let attempts = 0;

    function reset() {
        cancel(timer);
        phase = 'idle';
        attempts = 0;
    }

    function scheduleRetry() {
        cancel(timer);
        if (attempts >= 2) {
            phase = 'failed';
            exhausted();
            return;
        }
        phase = 'backoff';
        timer = schedule(start, 2500);
    }

    function retry() {
        if (phase === 'waiting') scheduleRetry();
    }

    function start() {
        attempts++;
        phase = 'waiting';
        timer = schedule(retry, 14000);
        refresh(attempts);
    }

    return {
        get pending() { return phase === 'waiting' || phase === 'backoff'; },
        get failed() { return phase === 'failed'; },
        request() {
            if (phase !== 'idle') return;
            if (attempts === 0) start();
            else scheduleRetry();
        },
        retry,
        ready() {
            cancel(timer);
            phase = 'idle';
        },
        reset
    };
}

if (typeof module !== 'undefined') module.exports = { createCampaignRetry };
