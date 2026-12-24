const { test } = require('node:test');
const assert = require('node:assert/strict');
const { createCampaignRetry } = require('../src/campaign-retry');

function setup(t) {
    t.mock.timers.enable({ apis: ['setTimeout'] });
    const calls = [];
    const check = createCampaignRetry({
        refresh: attempt => calls.push(attempt),
        exhausted: () => calls.push('failed')
    });
    check.request();
    return { check, calls, tick: ms => t.mock.timers.tick(ms) };
}

test('duplicate failures and polling do not start extra refreshes', t => {
    const { check, calls, tick } = setup(t);
    check.retry();
    check.retry();
    check.request();
    tick(2499);
    assert.equal(check.pending, true);
    assert.deepEqual(calls, [1]);
    tick(1);
    assert.deepEqual(calls, [1, 2]);
    check.retry();
    check.request();
    tick(30000);
    assert.equal(check.failed, true);
    assert.deepEqual(calls, [1, 2, 'failed']);
});

test('late success or logout cancels a scheduled retry', t => {
    const { check, calls, tick } = setup(t);
    check.retry();
    check.ready();
    tick(30000);
    assert.equal(check.pending, false);
    check.reset();
    check.request();
    check.retry();
    check.reset();
    tick(30000);
    assert.deepEqual(calls, [1, 1]);
});

test('missing IPC response triggers one retry and then manual recovery', t => {
    const { check, calls, tick } = setup(t);
    tick(14000);
    tick(2500);
    tick(14000);
    assert.deepEqual(calls, [1, 2, 'failed']);
    check.reset();
    check.request();
    assert.deepEqual(calls, [1, 2, 'failed', 1]);
});

test('rejected refreshed session cannot cause an endless loop', t => {
    const { check, calls, tick } = setup(t);
    check.ready();
    check.request();
    tick(2500);
    check.ready();
    check.request();
    assert.deepEqual(calls, [1, 2, 'failed']);
});
