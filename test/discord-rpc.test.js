const { test } = require('node:test');
const assert = require('node:assert/strict');
const { EventEmitter } = require('node:events');
const DiscordRPCManager = require('../src/discord-rpc-manager');

class FakePipe extends EventEmitter {
  constructor(p) { super(); this.path = p; this.writes = []; this.destroyed = false; }
  write(buf) { this.writes.push(buf); }
  destroy() { if (this.destroyed) return; this.destroyed = true; this.emit('close'); }
  frames() {
    return this.writes.map(b => ({ op: b.readInt32LE(0), body: JSON.parse(b.subarray(8).toString('utf8')) }));
  }
}

function setup(t, { failPipes = 0 } = {}) {
  t.mock.timers.enable({ apis: ['setTimeout', 'Date'] });
  const pipes = [];
  const rpc = new DiscordRPCManager('123456789', {
    createConnection: (p) => {
      const pipe = new FakePipe(p);
      pipes.push(pipe);
      const index = pipes.length - 1;
      process.nextTick(() => (index < failPipes ? pipe.emit('error', new Error('ENOENT')) : pipe.emit('connect')));
      return pipe;
    }
  });
  const origLog = console.log;
  console.log = () => {};
  t.after(() => { console.log = origLog; rpc.stop(); });
  return { rpc, pipes };
}

const tickAsync = () => new Promise(r => process.nextTick(r));

test('SET_ACTIVITY is throttled and identical updates are dropped', async (t) => {
  const { rpc, pipes } = setup(t);
  rpc.start();
  await tickAsync();
  const pipe = pipes[0];

  rpc.setActivity({ details: 'A' });
  rpc.setActivity({ details: 'A' });
  rpc.setActivity({ details: 'B' });
  rpc.setActivity({ details: 'C' });

  const activities = () => pipe.frames().filter(f => f.body.cmd === 'SET_ACTIVITY').map(f => f.body.args.activity.details);
  assert.deepEqual(activities(), ['A'], 'only the first goes out immediately');

  t.mock.timers.tick(15000);
  assert.deepEqual(activities(), ['A', 'C'], 'then only the latest one');

  rpc.setActivity({ details: 'C' });
  t.mock.timers.tick(30000);
  assert.deepEqual(activities(), ['A', 'C'], 'unchanged activity is not resent');
});

test('error on a live connection does not open a second one', async (t) => {
  const { rpc, pipes } = setup(t);
  rpc.start();
  await tickAsync();
  assert.equal(pipes.length, 1);

  pipes[0].emit('error', new Error('EPIPE'));
  await tickAsync();
  assert.equal(pipes.length, 1, 'no immediate connection to the next pipe');

  t.mock.timers.tick(20000);
  await tickAsync();
  assert.equal(pipes.length, 2, 'one reconnect after the delay');
  assert.equal(rpc.connected, true);
});

test('missing pipes are skipped while connecting', async (t) => {
  const { rpc, pipes } = setup(t, { failPipes: 2 });
  rpc.start();
  for (let i = 0; i < 5; i++) await tickAsync();
  assert.equal(pipes.length, 3);
  assert.equal(rpc.client, pipes[2]);
});

test('PING from Discord is answered with PONG', async (t) => {
  const { rpc, pipes } = setup(t);
  rpc.start();
  await tickAsync();
  const body = Buffer.from(JSON.stringify({ nonce: 'n' }));
  const header = Buffer.alloc(8);
  header.writeInt32LE(3, 0);
  header.writeInt32LE(body.length, 4);
  pipes[0].emit('data', Buffer.concat([header, body]));
  assert.ok(pipes[0].frames().some(f => f.op === 4 && f.body.nonce === 'n'));
});
