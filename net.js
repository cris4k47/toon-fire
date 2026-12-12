// ============================================================================
// TOON FIRE — Real-Time Online Multiplayer Transport (net.js)
// Zero-dependency MQTT 3.1.1 over WSS (works across mobile 4G/5G CGNAT)
// + BroadcastChannel for instant local/multi-tab sync & deduplication.
// ============================================================================

const BROKERS = [
  "wss://broker.emqx.io:8084/mqtt",
  "wss://broker.hivemq.com:8884/mqtt",
  "wss://test.mosquitto.org:8081/mqtt"
];

const enc = new TextEncoder();
const dec = new TextDecoder();

function encodeVarInt(len) {
  const out = [];
  do {
    let b = len % 128;
    len = Math.floor(len / 128);
    if (len > 0) b |= 128;
    out.push(b);
  } while (len > 0);
  return out;
}

function encodeUtf8String(str) {
  const bytes = enc.encode(str);
  const out = new Uint8Array(2 + bytes.length);
  out[0] = (bytes.length >> 8) & 0xff;
  out[1] = bytes.length & 0xff;
  out.set(bytes, 2);
  return out;
}

function concatBytes(...arrays) {
  let total = 0;
  for (const a of arrays) total += a.length;
  const out = new Uint8Array(total);
  let off = 0;
  for (const a of arrays) {
    out.set(a, off);
    off += a.length;
  }
  return out;
}

function buildMqttConnect(clientId) {
  const varHeader = new Uint8Array([
    0x00, 0x04, 0x4d, 0x51, 0x54, 0x54, // "MQTT"
    0x04,                               // Protocol level 4 (3.1.1)
    0x02,                               // Clean Session
    0x00, 0x3c                          // Keep Alive = 60s
  ]);
  const payload = encodeUtf8String(clientId);
  const remLen = encodeVarInt(varHeader.length + payload.length);
  return concatBytes(new Uint8Array([0x10, ...remLen]), varHeader, payload);
}

function buildMqttSubscribe(packetId, topic) {
  const pid = new Uint8Array([(packetId >> 8) & 0xff, packetId & 0xff]);
  const t = encodeUtf8String(topic);
  const qos = new Uint8Array([0x00]);
  const remLen = encodeVarInt(pid.length + t.length + qos.length);
  return concatBytes(new Uint8Array([0x82, ...remLen]), pid, t, qos);
}

function buildMqttPublish(topic, textPayload) {
  const t = encodeUtf8String(topic);
  const p = enc.encode(textPayload);
  const remLen = encodeVarInt(t.length + p.length);
  return concatBytes(new Uint8Array([0x30, ...remLen]), t, p);
}

export class OnlineRoom {
  constructor({ roomCode, playerId, onMessage, onStatus }) {
    this.roomCode = (roomCode || "PUEBLO-1").toUpperCase().replace(/[^A-Z0-9_-]/g, "").slice(0, 16) || "PUEBLO-1";
    this.playerId = playerId;
    this.topic = `toonfire/v1/rooms/${this.roomCode}`;
    this.onMessage = onMessage || (() => {});
    this.onStatus = onStatus || (() => {});

    this.ws = null;
    this.bc = null;
    this.brokerIdx = 0;
    this.connected = false;
    this.closed = false;
    this.seq = 0;
    this.pingTimer = null;
    this.reconnectTimer = null;
    this.rxBuf = new Uint8Array(0);
    this.seen = new Set();
    this.seenOrder = [];
  }

  connect() {
    this.closed = false;
    // 1) Local BroadcastChannel (instant sync between tabs on same browser)
    if (typeof BroadcastChannel !== "undefined") {
      try {
        this.bc = new BroadcastChannel(`toonfire_bc_${this.roomCode}`);
        this.bc.onmessage = (ev) => {
          if (ev.data && typeof ev.data === "object") this._handleIncoming(ev.data);
        };
      } catch (_) {}
    }
    // 2) Public WSS MQTT broker for real cross-device internet play
    this._connectBroker();
  }

  _connectBroker() {
    if (this.closed) return;
    this._cleanupWs();
    const url = BROKERS[this.brokerIdx % BROKERS.length];
    this.onStatus("connecting", url);

    let ws;
    try {
      ws = new WebSocket(url, ["mqtt"]);
      ws.binaryType = "arraybuffer";
    } catch (_) {
      this._scheduleReconnect();
      return;
    }
    this.ws = ws;
    this.rxBuf = new Uint8Array(0);

    const connectTimeout = setTimeout(() => {
      if (!this.connected && this.ws === ws) {
        try { ws.close(); } catch (_) {}
      }
    }, 5500);

    ws.onopen = () => {
      if (this.closed || this.ws !== ws) return;
      const clientId = `tf_${this.playerId}_${Math.floor(Math.random() * 9999)}`;
      try {
        ws.send(buildMqttConnect(clientId));
      } catch (_) {}
    };

    ws.onmessage = (ev) => {
      if (this.closed || this.ws !== ws) return;
      const chunk = new Uint8Array(ev.data);
      this.rxBuf = concatBytes(this.rxBuf, chunk);
      this._drainRx(connectTimeout);
    };

    ws.onerror = () => {
      // onclose will handle failover
    };

    ws.onclose = () => {
      clearTimeout(connectTimeout);
      if (this.ws !== ws) return;
      this.connected = false;
      this._cleanupPing();
      if (!this.closed) {
        this.brokerIdx = (this.brokerIdx + 1) % BROKERS.length;
        this.onStatus("reconnecting", url);
        this._scheduleReconnect();
      }
    };
  }

  _drainRx(connectTimeout) {
    let offset = 0;
    const buf = this.rxBuf;
    while (offset + 2 <= buf.length) {
      const header = buf[offset];
      let mult = 1, remLen = 0, lenBytes = 0, completeLen = false;
      for (let i = 1; i <= 4; i++) {
        if (offset + i >= buf.length) break;
        const b = buf[offset + i];
        remLen += (b & 0x7f) * mult;
        mult *= 128;
        lenBytes = i;
        if ((b & 0x80) === 0) { completeLen = true; break; }
      }
      if (!completeLen) break;
      const packetTotal = 1 + lenBytes + remLen;
      if (offset + packetTotal > buf.length) break;

      const pktType = header & 0xf0;
      const bodyStart = offset + 1 + lenBytes;
      const bodyEnd = offset + packetTotal;

      if (pktType === 0x20 && remLen >= 2) {
        // CONNACK
        const rc = buf[bodyStart + 1];
        if (rc === 0) {
          clearTimeout(connectTimeout);
          this.connected = true;
          this.onStatus("connected", BROKERS[this.brokerIdx % BROKERS.length]);
          try {
            this.ws.send(buildMqttSubscribe(1, this.topic));
          } catch (_) {}
          this._cleanupPing();
          this.pingTimer = setInterval(() => {
            if (this.ws && this.ws.readyState === WebSocket.OPEN) {
              try { this.ws.send(new Uint8Array([0xc0, 0x00])); } catch (_) {}
            }
          }, 25000);
        }
      } else if (pktType === 0x30) {
        // PUBLISH
        const qos = (header & 0x06) >> 1;
        if (bodyStart + 2 <= bodyEnd) {
          const topicLen = (buf[bodyStart] << 8) | buf[bodyStart + 1];
          const payloadStart = bodyStart + 2 + topicLen + (qos > 0 ? 2 : 0);
          if (payloadStart <= bodyEnd) {
            try {
              const text = dec.decode(buf.subarray(payloadStart, bodyEnd));
              const data = JSON.parse(text);
              this._handleIncoming(data);
            } catch (_) {}
          }
        }
      }

      offset += packetTotal;
    }
    this.rxBuf = offset > 0 ? buf.slice(offset) : buf;
  }

  _handleIncoming(data) {
    if (!data || data._from === this.playerId) return;
    if (data._from && data._seq !== undefined) {
      const key = `${data._from}:${data._seq}`;
      if (this.seen.has(key)) return;
      this.seen.add(key);
      this.seenOrder.push(key);
      if (this.seenOrder.length > 300) {
        const old = this.seenOrder.shift();
        this.seen.delete(old);
      }
    }
    this.onMessage(data);
  }

  send(payload) {
    if (this.closed) return;
    const msg = { ...payload, _from: this.playerId, _seq: ++this.seq };
    if (this.bc) {
      try { this.bc.postMessage(msg); } catch (_) {}
    }
    if (this.connected && this.ws && this.ws.readyState === WebSocket.OPEN) {
      try {
        this.ws.send(buildMqttPublish(this.topic, JSON.stringify(msg)));
      } catch (_) {}
    }
  }

  _scheduleReconnect() {
    clearTimeout(this.reconnectTimer);
    this.reconnectTimer = setTimeout(() => this._connectBroker(), 2200);
  }

  _cleanupPing() {
    if (this.pingTimer) { clearInterval(this.pingTimer); this.pingTimer = null; }
  }

  _cleanupWs() {
    this._cleanupPing();
    if (this.ws) {
      try { this.ws.onclose = null; this.ws.onerror = null; this.ws.onmessage = null; this.ws.close(); } catch (_) {}
      this.ws = null;
    }
    this.connected = false;
  }

  disconnect() {
    this.closed = true;
    clearTimeout(this.reconnectTimer);
    this._cleanupWs();
    if (this.bc) {
      try { this.bc.close(); } catch (_) {}
      this.bc = null;
    }
  }
}
