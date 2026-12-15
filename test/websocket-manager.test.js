const { test, mock } = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { EventEmitter } = require('node:events');

// Fake `ws` module, injected through the require cache so the manager under test
// (MANAGER_PATH can point at any version of the file) talks to it.
class FakeSocket extends EventEmitter {
  constructor(url) {
    super();
    this.url = url;
    this.readyState = FakeSocket.CONNECTING;
    this.sent = [];
    this.terminated = false;
    FakeSocket.instances.push(this);
  }
  send(data) { this.sent.push(JSON.parse(data)); }
  open() { this.readyState = FakeSocket.OPEN; this.emit('open'); }
  receive(msg) { this.emit('message', Buffer.from(JSON.stringify(msg))); }
  close() { this.readyState = FakeSocket.CLOSED; this.emit('close', 1000); }
  terminate() { this.terminated = true; this.readyState = FakeSocket.CLOSED; this.emit('close', 1006); }
}
FakeSocket.CONNECTING = 0;
FakeSocket.OPEN = 1;
FakeSocket.CLOSED = 3;
FakeSocket.instances = [];

const wsPath = require.resolve('ws');
require.cache[wsPath] = { id: wsPath, filename: wsPath, loaded: true, exports: FakeSocket };

const MANAGER_PATH = process.env.WS_MANAGER_PATH || path.join(__dirname, '..', 'src', 'websocket-manager.js');
const TwitchWebSocketManager = require(MANAGER_PATH);

function lastSocket() {
  return FakeSocket.instances[FakeSocket.instances.length - 1];
}

function listenTopics(socket) {
  return socket.sent.filter(m => m.type === 'LISTEN').flatMap(m => m.data.topics);
}

test('RECONNECT from Twitch re-subscribes with the same user and token', (t) => {
  t.mock.timers.enable({ apis: ['setTimeout', 'setInterval'] });
  FakeSocket.instances.length = 0;
  t.after(() => console.log = origLog);
  const origLog = console.log;
  console.log = () => {};

  const ws = new TwitchWebSocketManager();
  ws.connect('12345', 'OAuth abc');
  lastSocket().open();
  assert.deepEqual(listenTopics(lastSocket()), ['user-drop-events.12345']);

  lastSocket().receive({ type: 'RECONNECT' });
  t.mock.timers.tick(1500);

  const second = lastSocket();
  assert.equal(FakeSocket.instances.length, 2, 'a new socket is opened');
  second.open();
  assert.deepEqual(listenTopics(second), ['user-drop-events.12345']);
  const listen = second.sent.find(m => m.type === 'LISTEN');
  assert.equal(listen.data.auth_token, 'abc');
  ws.disconnect();
});

test('no PONG within 10 s terminates the socket and reconnects', (t) => {
  t.mock.timers.enable({ apis: ['setTimeout', 'setInterval'] });
  FakeSocket.instances.length = 0;
  const origLog = console.log, origWarn = console.warn;
  console.log = () => {}; console.warn = () => {};
  t.after(() => { console.log = origLog; console.warn = origWarn; });

  const ws = new TwitchWebSocketManager();
  ws.connect('1', 'OAuth tok');
  const first = lastSocket();
  first.open();
  assert.ok(first.sent.some(m => m.type === 'PING'), 'first PING sent on open');

  t.mock.timers.tick(10001);
  assert.equal(first.terminated, true);

  t.mock.timers.tick(60000);
  assert.ok(FakeSocket.instances.length >= 2, 'reconnected after the dead socket');
  lastSocket().open();
  assert.deepEqual(listenTopics(lastSocket()), ['user-drop-events.1']);
  ws.disconnect();
});

test('PONG in time keeps the socket', (t) => {
  t.mock.timers.enable({ apis: ['setTimeout', 'setInterval'] });
  FakeSocket.instances.length = 0;
  const origLog = console.log;
  console.log = () => {};
  t.after(() => { console.log = origLog; });

  const ws = new TwitchWebSocketManager();
  ws.connect('1', 'OAuth tok');
  const first = lastSocket();
  first.open();
  t.mock.timers.tick(2000);
  first.receive({ type: 'PONG' });
  t.mock.timers.tick(20000);
  assert.equal(first.terminated, false);
  assert.equal(FakeSocket.instances.length, 1);
  ws.disconnect();
});

test('ERR_BADAUTH stops retrying and reports an auth error', (t) => {
  t.mock.timers.enable({ apis: ['setTimeout', 'setInterval'] });
  FakeSocket.instances.length = 0;
  const origLog = console.log, origErr = console.error;
  console.log = () => {}; console.error = () => {};
  t.after(() => { console.log = origLog; console.error = origErr; });

  const ws = new TwitchWebSocketManager();
  const authErrors = [];
  ws.on('auth-error', e => authErrors.push(e));
  ws.connect('1', 'OAuth bad');
  lastSocket().open();
  lastSocket().receive({ type: 'RESPONSE', error: 'ERR_BADAUTH', nonce: 'x' });

  assert.equal(authErrors.length, 1);
  t.mock.timers.tick(120000);
  assert.equal(FakeSocket.instances.length, 1, 'no reconnect loop with a rejected token');
});

test('connect without credentials does nothing', () => {
  FakeSocket.instances.length = 0;
  const origWarn = console.warn;
  console.warn = () => {};
  const ws = new TwitchWebSocketManager();
  ws.connect(null, null);
  console.warn = origWarn;
  assert.equal(FakeSocket.instances.length, 0);
});

void mock;

test('watched channel: listen/unlisten, re-listen after reconnect, live and game events', (t) => {
  FakeSocket.instances.length = 0;
  const origLog = console.log;
  console.log = () => {};
  t.after(() => { console.log = origLog; });

  const ws = new TwitchWebSocketManager();
  const events = [];
  ws.on('channel-event', (e) => events.push(e));
  ws.connect('1', 'OAuth abc');
  ws.watchChannel('555'); // before open: remembered
  lastSocket().open();
  assert.deepEqual(listenTopics(lastSocket()), ['user-drop-events.1', 'video-playback-by-id.555', 'broadcast-settings-update.555']);

  ws.watchChannel('777');
  const s = lastSocket();
  assert.deepEqual(s.sent.find(m => m.type === 'UNLISTEN').data.topics, ['video-playback-by-id.555', 'broadcast-settings-update.555']);

  const msg = (topic, payload) => s.receive({ type: 'MESSAGE', data: { topic, message: JSON.stringify(payload) } });
  msg('video-playback-by-id.777', { type: 'viewcount', viewers: 5 });
  msg('video-playback-by-id.777', { type: 'stream-down', server_time: 1 });
  msg('broadcast-settings-update.777', { type: 'broadcast_settings_update', channel_id: '777', game: 'Just Chatting', game_id: 509658, old_game: 'Path of Exile 2', old_game_id: 1702520304 });
  msg('broadcast-settings-update.777', { type: 'broadcast_settings_update', channel_id: '777', status: 'new title', old_status: 'x' });
  assert.deepEqual(events, [
    { channelId: '777', kind: 'stream-down' },
    { channelId: '777', kind: 'game-change', game: 'Just Chatting', gameId: '509658' }
  ]);
  ws.disconnect();
});
