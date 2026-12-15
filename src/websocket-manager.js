/**
 * Twitch PubSub WebSocket Manager
 * Connects to wss://pubsub-edge.twitch.tv/v1
 * Subscribes to user-drop-events for real-time drop progress
 */

const WebSocket = require('ws');

const PUBSUB_URL = 'wss://pubsub-edge.twitch.tv/v1';
const PING_INTERVAL_MS = 4 * 60 * 1000; // Twitch requires a PING at least every 5 minutes
const PONG_TIMEOUT_MS = 10 * 1000;      // No PONG within 10 s -> connection is dead, reconnect

class TwitchWebSocketManager {
  constructor(options = {}) {
    this.WebSocketImpl = options.WebSocketImpl || WebSocket;
    this.url = options.url || PUBSUB_URL;
    this.socket = null;
    this.userId = null;
    this.authToken = null;
    this.reconnectAttempts = 0;
    this.maxReconnectAttempts = 10;
    this.pingInterval = null;
    this.pongTimer = null;
    this.reconnectTimer = null;
    this.listeners = new Map();
    this.isConnected = false;
    this.subscribed = false;
    // Channel being watched: its stream-up/down and game changes come in real time
    this.watchedChannelId = null;
  }

  static channelTopics(channelId) {
    return [`video-playback-by-id.${channelId}`, `broadcast-settings-update.${channelId}`];
  }

  /**
   * Follow live / game events of the channel being watched (null to stop).
   */
  watchChannel(channelId) {
    const id = channelId && /^\d{1,20}$/.test(String(channelId)) ? String(channelId) : null;
    if (id === this.watchedChannelId) return;
    const open = this.socket && this.socket.readyState === this.WebSocketImpl.OPEN;
    if (open && this.watchedChannelId) this._send('UNLISTEN', TwitchWebSocketManager.channelTopics(this.watchedChannelId));
    this.watchedChannelId = id;
    if (open && id) this._send('LISTEN', TwitchWebSocketManager.channelTopics(id));
  }

  _send(type, topics) {
    this.socket.send(JSON.stringify({ type, nonce: this._generateNonce(), data: { topics, auth_token: this.authToken } }));
    console.log(`[WS] ${type} ${topics.join(', ')}`);
  }

  /**
   * Connect to Twitch PubSub with the given user credentials
   */
  connect(userId, authToken) {
    const cleanAuth = authToken ? String(authToken).replace(/^OAuth\s+/i, '') : '';

    if (!userId || !cleanAuth) {
      console.warn('[WS] connect() called without userId/authToken. Ignoring.');
      return;
    }

    if (this.isConnected && this.userId === userId && this.authToken === cleanAuth) {
      console.log(`[WS] Already connected for userId ${userId}. Skipping redundant connect.`);
      return;
    }

    // Drop any previous socket and pending timers (keeps the new credentials below).
    this._teardownSocket();

    this.userId = userId;
    this.authToken = cleanAuth;
    this.subscribed = false;

    let socket;
    try {
      socket = new this.WebSocketImpl(this.url);
    } catch (error) {
      console.error('[WS] Connection failed:', error.message);
      this._attemptReconnect();
      return;
    }
    this.socket = socket;

    socket.on('open', () => {
      if (this.socket !== socket) return;
      console.log('[WS] Connected to Twitch PubSub');
      this.isConnected = true;
      this.reconnectAttempts = 0;
      this._startPingLoop();
      this._subscribeToDropEvents();
      if (this.watchedChannelId) this._send('LISTEN', TwitchWebSocketManager.channelTopics(this.watchedChannelId));
    });

    socket.on('message', (raw) => {
      if (this.socket !== socket) return;
      try {
        const message = JSON.parse(raw.toString());
        this._handleMessage(message);
      } catch (e) {
        console.error('[WS] Failed to parse message:', e.message);
      }
    });

    socket.on('error', (error) => {
      console.error('[WS] Error:', error.message);
    });

    socket.on('close', (code) => {
      if (this.socket !== socket) return; // a socket we already replaced or closed on purpose
      console.log(`[WS] Disconnected (code: ${code})`);
      this.socket = null;
      this.isConnected = false;
      this.subscribed = false;
      this._stopPingLoop();
      this._attemptReconnect();
    });
  }

  /**
   * Subscribe to drop-related events for the current user
   */
  _subscribeToDropEvents() {
    if (!this.socket || this.socket.readyState !== this.WebSocketImpl.OPEN) return;

    const topics = [`user-drop-events.${this.userId}`];

    const payload = {
      type: 'LISTEN',
      nonce: this._generateNonce(),
      data: {
        topics,
        auth_token: this.authToken
      }
    };

    this.socket.send(JSON.stringify(payload));
    console.log(`[WS] Subscribing to topics: ${topics.join(', ')}`);
  }

  /**
   * Handle incoming PubSub messages
   */
  _handleMessage(message) {
    const { type } = message;

    switch (type) {
      case 'PONG':
        if (this.pongTimer) {
          clearTimeout(this.pongTimer);
          this.pongTimer = null;
        }
        break;

      case 'RESPONSE':
        if (message.error) {
          console.error(`[WS] Subscription error: ${message.error}`);
          if (message.error === 'ERR_BADAUTH') {
            // The token is not accepted by PubSub: retrying with the same token is pointless.
            this.emit('auth-error', { error: message.error });
            this.disconnect();
          }
        } else {
          console.log('[WS] Subscription successful');
          this.subscribed = true;
        }
        break;

      case 'MESSAGE':
        this._handleDataMessage(message.data);
        break;

      case 'RECONNECT': {
        console.log('[WS] Server requested reconnect');
        // disconnect() clears the credentials, so keep them for the new connection.
        const { userId, authToken } = this;
        this.disconnect();
        this.reconnectTimer = setTimeout(() => {
          this.reconnectTimer = null;
          this.connect(userId, authToken);
        }, 1000);
        break;
      }

      default:
        console.log(`[WS] Unknown message type: ${type}`);
    }
  }

  /**
   * Handle data messages (drop progress, claims, etc.)
   */
  _handleDataMessage(data) {
    if (!data || !data.topic || !data.message) return;

    try {
      const payload = JSON.parse(data.message);
      if (data.topic.includes('user-drop-events')) {
        this._handleDropEvent(payload);
      } else if (data.topic.startsWith('video-playback-by-id.')) {
        const channelId = data.topic.split('.')[1];
        if (payload.type === 'stream-down' || payload.type === 'stream-up') {
          this.emit('channel-event', { channelId, kind: payload.type });
        }
      } else if (data.topic.startsWith('broadcast-settings-update.')) {
        const channelId = data.topic.split('.')[1];
        if (payload.type === 'broadcast_settings_update' && (payload.game_id !== undefined || payload.game !== undefined) &&
            String(payload.game_id ?? '') !== String(payload.old_game_id ?? '')) {
          this.emit('channel-event', { channelId, kind: 'game-change', game: payload.game || null, gameId: payload.game_id != null ? String(payload.game_id) : null });
        }
      }
    } catch (e) {
      console.error('[WS] Failed to parse data message:', e.message);
    }
  }

  /**
   * Handle drop-specific events
   */
  _handleDropEvent(payload) {
    const eventType = payload.type || payload.event_type;

    switch (eventType) {
      case 'drop-progress':
      case 'drop-progress-update': // alternative event name Twitch sometimes uses
        this.emit('drop-progress', {
          dropId: payload.data?.drop_id || payload.drop_id,
          currentProgress: payload.data?.current_progress_min ?? payload.current_progress_min,
          requiredProgress: payload.data?.required_progress_min ?? payload.required_progress_min,
          channelId: payload.data?.channel_id || payload.channel_id,
          raw: payload
        });
        break;

      case 'drop-claim':
        // Twitch says the drop is earned and can be claimed now
        this.emit('drop-claim', {
          dropId: payload.data?.drop_id || payload.drop_id,
          dropInstanceId: payload.data?.drop_instance_id || payload.drop_instance_id || null,
          raw: payload
        });
        break;

      default:
        this.emit('drop-event', { type: eventType, raw: payload });
        console.log(`[WS] Unknown drop event type: ${eventType}`, JSON.stringify(payload).substring(0, 300));
    }
  }

  _sendPing() {
    if (!this.socket || this.socket.readyState !== this.WebSocketImpl.OPEN) return;
    this.socket.send(JSON.stringify({ type: 'PING' }));
    if (this.pongTimer) clearTimeout(this.pongTimer);
    const socket = this.socket;
    this.pongTimer = setTimeout(() => {
      this.pongTimer = null;
      if (this.socket !== socket) return;
      console.warn('[WS] No PONG within 10s. Reconnecting...');
      // terminate() fires 'close', which schedules the reconnect.
      try { socket.terminate(); } catch (e) { /* ignore */ }
    }, PONG_TIMEOUT_MS);
  }

  _startPingLoop() {
    this._stopPingLoop();
    this.pingInterval = setInterval(() => this._sendPing(), PING_INTERVAL_MS);
    this._sendPing();
  }

  _stopPingLoop() {
    if (this.pingInterval) {
      clearInterval(this.pingInterval);
      this.pingInterval = null;
    }
    if (this.pongTimer) {
      clearTimeout(this.pongTimer);
      this.pongTimer = null;
    }
  }

  /**
   * Exponential backoff reconnection
   */
  _attemptReconnect() {
    if (this.reconnectTimer) return;
    if (!this.userId || !this.authToken) return;

    if (this.reconnectAttempts >= this.maxReconnectAttempts) {
      console.error('[WS] Max reconnect attempts reached. Giving up.');
      this.emit('disconnected', { permanent: true });
      return;
    }

    this.reconnectAttempts++;
    const delay = Math.min(1000 * Math.pow(2, this.reconnectAttempts), 30000);
    console.log(`[WS] Reconnecting in ${delay}ms (attempt ${this.reconnectAttempts}/${this.maxReconnectAttempts})...`);

    const { userId, authToken } = this;
    this.reconnectTimer = setTimeout(() => {
      this.reconnectTimer = null;
      this.connect(userId, authToken);
    }, delay);
  }

  _generateNonce() {
    return Math.random().toString(36).substring(2, 15);
  }

  // --- Event emitter ---

  on(eventName, callback) {
    if (!this.listeners.has(eventName)) {
      this.listeners.set(eventName, []);
    }
    this.listeners.get(eventName).push(callback);
  }

  emit(eventName, data) {
    if (this.listeners.has(eventName)) {
      this.listeners.get(eventName).forEach(cb => cb(data));
    }
  }

  removeAllListeners() {
    this.listeners.clear();
  }

  /**
   * Get current connection status
   */
  getStatus() {
    return {
      connected: this.isConnected,
      subscribed: this.subscribed,
      reconnectAttempts: this.reconnectAttempts,
      userId: this.userId
    };
  }

  /** Close the socket and stop timers, keeping userId/authToken. */
  _teardownSocket() {
    this._stopPingLoop();
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    this.isConnected = false;
    this.subscribed = false;
    const socket = this.socket;
    this.socket = null;
    if (socket) {
      try {
        socket.removeAllListeners();
        // ws emits 'error' when a CONNECTING socket is closed: keep a handler so it is not thrown.
        socket.on('error', () => {});
        socket.terminate();
      } catch (e) { /* ignore */ }
    }
  }

  /**
   * Cleanly disconnect (no automatic reconnect afterwards)
   */
  disconnect() {
    this._teardownSocket();
    this.userId = null;
    this.authToken = null;
    this.reconnectAttempts = 0;
  }
}

module.exports = TwitchWebSocketManager;
