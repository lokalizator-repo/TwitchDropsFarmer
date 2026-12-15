const net = require('net');

// Discord allows about 5 SET_ACTIVITY calls per 20 seconds. Stay well below that
// and always send the latest activity once the window opens.
const MIN_ACTIVITY_INTERVAL_MS = 15000;

const OP_HANDSHAKE = 0;
const OP_FRAME = 1;
const OP_CLOSE = 2;
const OP_PING = 3;
const OP_PONG = 4;

class DiscordRPCManager {
  constructor(clientId, options = {}) {
    this.clientId = clientId;
    this.client = null;
    this.connected = false;
    this.connecting = false;
    this.enabled = false;
    this.lastActivity = null;
    this.lastSentKey = null;
    this.lastSentAt = null; // null = nothing sent yet
    this.pendingTimer = null;
    this.reconnectTimer = null;
    this.readBuffer = Buffer.alloc(0);
    this.createConnection = options.createConnection || ((p) => net.createConnection(p));
    this.minActivityInterval = options.minActivityInterval ?? MIN_ACTIVITY_INTERVAL_MS;
  }

  /**
   * Start and enable RPC connection
   */
  start() {
    this.enabled = true;
    this.connect();
  }

  /**
   * Connect to Discord Named Pipe
   */
  connect() {
    if (this.client || this.connecting || !this.enabled) return;
    this.connecting = true;

    let pipeIndex = 0;
    const tryConnect = () => {
      if (!this.enabled) {
        this.connecting = false;
        return;
      }
      if (pipeIndex > 9) {
        // Discord is not running: retry in 20 seconds
        this.connecting = false;
        this._scheduleReconnect();
        return;
      }

      const pipePath = process.platform === 'win32'
        ? `\\\\.\\pipe\\discord-ipc-${pipeIndex}`
        : `${process.env.XDG_RUNTIME_DIR || process.env.TMPDIR || '/tmp'}/discord-ipc-${pipeIndex}`;
      const socket = this.createConnection(pipePath);
      let established = false;

      socket.on('connect', () => {
        if (!this.enabled) {
          socket.destroy();
          this.connecting = false;
          return;
        }
        established = true;
        this.connecting = false;
        console.log(`[Discord RPC] Connected on pipe ${pipeIndex}`);
        this.client = socket;
        this.connected = true;
        this.readBuffer = Buffer.alloc(0);
        this.lastSentKey = null;

        this._handshake();

        // Send the pending activity after the handshake has been processed
        if (this.lastActivity) {
          this._scheduleSend(1000);
        }
      });

      socket.on('data', (chunk) => this._onData(socket, chunk));

      socket.on('error', () => {
        socket.destroy();
        if (established) {
          // Error on a live connection: 'close' takes care of the reconnect.
          // Trying the next pipe here would open a second connection.
          return;
        }
        pipeIndex++;
        tryConnect();
      });

      socket.on('close', () => {
        if (this.client === socket) {
          console.log('[Discord RPC] Connection closed');
          this.connected = false;
          this.client = null;
          this._clearPending();
          this._scheduleReconnect();
        }
      });
    };

    tryConnect();
  }

  _onData(socket, chunk) {
    if (this.client !== socket) return;
    this.readBuffer = Buffer.concat([this.readBuffer, chunk]);
    while (this.readBuffer.length >= 8) {
      const op = this.readBuffer.readInt32LE(0);
      const len = this.readBuffer.readInt32LE(4);
      if (this.readBuffer.length < 8 + len) break;
      const body = this.readBuffer.subarray(8, 8 + len).toString('utf8');
      this.readBuffer = this.readBuffer.subarray(8 + len);

      if (op === OP_PING) {
        this._sendRaw(OP_PONG, body);
      } else if (op === OP_CLOSE) {
        console.log('[Discord RPC] Discord closed the connection:', body.substring(0, 200));
        socket.destroy();
      } else if (op === OP_FRAME) {
        try {
          const msg = JSON.parse(body);
          if (msg.evt === 'ERROR') console.warn('[Discord RPC] Error:', msg.data?.message || body.substring(0, 200));
        } catch (e) { /* ignore */ }
      }
    }
  }

  /**
   * Schedule reconnection retry
   */
  _scheduleReconnect() {
    if (this.reconnectTimer || !this.enabled) return;
    this.reconnectTimer = setTimeout(() => {
      this.reconnectTimer = null;
      this.connect();
    }, 20000);
  }

  _sendRaw(op, json) {
    if (!this.client || !this.connected) return;
    try {
      const len = Buffer.byteLength(json);
      const header = Buffer.alloc(8);
      header.writeInt32LE(op, 0);
      header.writeInt32LE(len, 4);
      this.client.write(Buffer.concat([header, Buffer.from(json, 'utf8')]));
    } catch (e) {
      console.error('[Discord RPC] Write error:', e.message);
    }
  }

  _send(op, data) {
    this._sendRaw(op, JSON.stringify(data));
  }

  /**
   * Send Client ID handshake
   */
  _handshake() {
    this._send(OP_HANDSHAKE, { v: 1, client_id: this.clientId });
  }

  _clearPending() {
    if (this.pendingTimer) {
      clearTimeout(this.pendingTimer);
      this.pendingTimer = null;
    }
  }

  _scheduleSend(delay) {
    if (this.pendingTimer) return;
    this.pendingTimer = setTimeout(() => {
      this.pendingTimer = null;
      this._flushActivity();
    }, Math.max(0, delay));
  }

  _flushActivity() {
    if (!this.connected || !this.enabled || !this.lastActivity) return;
    const key = JSON.stringify(this.lastActivity);
    if (key === this.lastSentKey) return; // nothing changed

    const wait = this.lastSentAt === null ? 0 : this.lastSentAt + this.minActivityInterval - Date.now();
    if (wait > 0) {
      this._scheduleSend(wait);
      return;
    }

    this._send(OP_FRAME, {
      cmd: 'SET_ACTIVITY',
      args: { pid: process.pid, activity: this.lastActivity },
      nonce: Math.random().toString()
    });
    this.lastSentKey = key;
    this.lastSentAt = Date.now();
  }

  /**
   * Update current rich presence activity (throttled, identical updates are dropped)
   */
  setActivity(activity) {
    this.lastActivity = activity;
    if (!this.connected || !this.enabled) return;
    if (this.pendingTimer) return; // latest activity goes out when the timer fires
    this._flushActivity();
  }

  /**
   * Disable and disconnect RPC
   */
  stop() {
    this.enabled = false;
    this.lastActivity = null;
    this.lastSentKey = null;
    this._clearPending();
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    if (this.client) {
      const client = this.client;
      this.client = null;
      this.connected = false;
      client.destroy();
      console.log('[Discord RPC] Disconnected and disabled');
    }
  }
}

module.exports = DiscordRPCManager;
