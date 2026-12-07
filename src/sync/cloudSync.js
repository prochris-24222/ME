import mqtt from 'mqtt';
import {
  createDefaultState,
  hydrateState,
  mergeStates,
  reduceDateAction
} from './stateReducer.js';

// SHA-256("ayla::leizer::glo-chris-7pm")
const EXPECTED_AUTH_HASH =
  'a8926ef458a1b9d12f9d325d289bff39c8edcd4ad2c3bb055269f2bf8d94f647';

const BROKER_URLS = [
  'wss://broker.emqx.io:8084/mqtt',
  'wss://broker.hivemq.com:8884/mqtt'
];

const LOCAL_STATE_CACHE_KEY = 'glo_chris_cloud_state_v2';

function bufToHex(buffer) {
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function bytesToBase64(bytes) {
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function base64ToBytes(b64) {
  const binary = atob(b64);
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    out[i] = binary.charCodeAt(i);
  }
  return out;
}

export async function verifySharedCredentials(username, password) {
  const cleanU = String(username || '').trim().toLowerCase();
  const cleanP = String(password || '').trim().toLowerCase();
  const material = `${cleanU}::${cleanP}::glo-chris-7pm`;
  const digest = await crypto.subtle.digest(
    'SHA-256',
    new TextEncoder().encode(material)
  );
  const hashHex = bufToHex(digest);
  if (hashHex !== EXPECTED_AUTH_HASH) {
    return null;
  }
  // Return a derived key secret we can safely store for session reconnect
  const roomDigest = await crypto.subtle.digest(
    'SHA-256',
    new TextEncoder().encode(`room::${material}`)
  );
  return {
    roomId: bufToHex(roomDigest).slice(0, 28),
    passKey: `${cleanU}:${cleanP}`
  };
}

async function deriveAesKey(passKey, roomId) {
  const enc = new TextEncoder();
  const baseKey = await crypto.subtle.importKey(
    'raw',
    enc.encode(passKey),
    { name: 'PBKDF2' },
    false,
    ['deriveKey']
  );
  return crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt: enc.encode(`gc-date-salt-${roomId}`),
      iterations: 25000,
      hash: 'SHA-256'
    },
    baseKey,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

async function encryptJSON(aesKey, obj) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const encoded = new TextEncoder().encode(JSON.stringify(obj));
  const cipher = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, aesKey, encoded);
  return JSON.stringify({
    v: 1,
    iv: bytesToBase64(iv),
    ct: bytesToBase64(new Uint8Array(cipher))
  });
}

async function decryptJSON(aesKey, rawString) {
  try {
    const wrapper = JSON.parse(rawString);
    if (!wrapper || !wrapper.iv || !wrapper.ct) return null;
    const iv = base64ToBytes(wrapper.iv);
    const ct = base64ToBytes(wrapper.ct);
    const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, aesKey, ct);
    return JSON.parse(new TextDecoder().decode(plain));
  } catch (_) {
    return null;
  }
}

export class CloudDateSync {
  constructor({ person, roomId, passKey, onUpdate }) {
    this.person = person; // 'glo' | 'chris'
    this.roomId = roomId;
    this.passKey = passKey;
    this.onUpdate = onUpdate;

    this.clientId = `gc-${person}-${Math.random().toString(36).slice(2, 9)}`;
    this.baseTopic = `lovenight/gc7pm/${roomId}`;
    this.stateTopic = `${this.baseTopic}/state`;
    this.actionTopic = `${this.baseTopic}/actions`;
    this.presencePrefix = `${this.baseTopic}/presence`;

    this.aesKey = null;
    this.clients = [];
    this.bc = null;
    this.heartbeatTimer = null;
    this.initialSyncDone = false;
    this.destroyed = false;

    this.seenActions = new Set();
    this.presenceMap = {
      glo: { arrived: person === 'glo', online: person === 'glo', ts: Date.now() },
      chris: { arrived: person === 'chris', online: person === 'chris', ts: Date.now() }
    };

    // Load cached local state as starting baseline
    let cached = null;
    try {
      const raw = localStorage.getItem(LOCAL_STATE_CACHE_KEY);
      if (raw) cached = JSON.parse(raw);
    } catch (_) {}

    this.state = hydrateState(cached || createDefaultState());
    this.state.arrived[person] = true;
  }

  async start() {
    this.aesKey = await deriveAesKey(this.passKey, this.roomId);
    if (this.destroyed) return;

    this.emit();

    // Same-browser tab sync via BroadcastChannel
    if (typeof BroadcastChannel !== 'undefined') {
      this.bc = new BroadcastChannel(`gc_room_${this.roomId}`);
      this.bc.onmessage = (ev) => {
        if (ev.data) this.handleDecodedPacket(ev.data);
      };
    }

    const willPayload = await encryptJSON(this.aesKey, {
      kind: 'PRESENCE',
      person: this.person,
      arrived: true,
      online: false,
      ts: Date.now()
    });

    // Connect to redundant WSS MQTT brokers
    for (const url of BROKER_URLS) {
      try {
        const client = mqtt.connect(url, {
          clientId: `${this.clientId}-${Math.random().toString(36).slice(2, 5)}`,
          clean: true,
          connectTimeout: 8000,
          reconnectPeriod: 3000,
          keepalive: 30,
          will: {
            topic: `${this.presencePrefix}/${this.person}`,
            payload: willPayload,
            qos: 1,
            retain: true
          }
        });

        client.on('connect', () => {
          if (this.destroyed) return;
          client.subscribe(
            [this.stateTopic, this.actionTopic, `${this.presencePrefix}/+`],
            { qos: 1 },
            async () => {
              await this.publishPresence(true, true);
              await this.publishPacket(
                this.actionTopic,
                {
                  kind: 'SYNC_REQUEST',
                  fromClient: this.clientId,
                  person: this.person,
                  ts: Date.now()
                },
                false
              );
            }
          );
        });

        client.on('message', async (topic, messageBuf) => {
          if (this.destroyed || !this.aesKey) return;
          const raw = messageBuf.toString();
          if (!raw) return;
          const packet = await decryptJSON(this.aesKey, raw);
          if (!packet) return;
          this.handleDecodedPacket(packet, topic);
        });

        this.clients.push(client);
      } catch (err) {
        console.warn('Broker connection skipped:', url, err);
      }
    }

    // After short window for retained snapshot arrival, ensure our arrival is persisted
    setTimeout(() => {
      if (this.destroyed) return;
      this.initialSyncDone = true;
      this.state.arrived[this.person] = true;
      this.persistLocal();
      this.emit();
    }, 900);

    // Keep live presence warm
    this.heartbeatTimer = setInterval(() => {
      this.publishPresence(true, true);
      this.emit();
    }, 12000);
  }

  async publishPacket(topic, obj, retain = false) {
    if (!this.aesKey || this.destroyed) return;
    if (this.bc && !retain) {
      try {
        this.bc.postMessage(obj);
      } catch (_) {}
    }
    const encrypted = await encryptJSON(this.aesKey, obj);
    for (const client of this.clients) {
      if (client.connected) {
        client.publish(topic, encrypted, { qos: 1, retain });
      }
    }
  }

  async publishPresence(arrived, online) {
    const pkt = {
      kind: 'PRESENCE',
      person: this.person,
      arrived,
      online,
      ts: Date.now()
    };
    this.presenceMap[this.person] = { arrived, online, ts: pkt.ts };
    if (this.bc) {
      try {
        this.bc.postMessage(pkt);
      } catch (_) {}
    }
    await this.publishPacket(`${this.presencePrefix}/${this.person}`, pkt, true);
  }

  handleDecodedPacket(packet) {
    if (!packet || typeof packet !== 'object') return;

    if (packet.kind === 'PRESENCE') {
      const p = packet.person;
      if (p === 'glo' || p === 'chris') {
        const prev = this.presenceMap[p] || { arrived: false, online: false, ts: 0 };
        if ((packet.ts || 0) >= (prev.ts || 0) - 2000) {
          this.presenceMap[p] = {
            arrived: Boolean(packet.arrived),
            online: Boolean(packet.online),
            ts: packet.ts || Date.now()
          };
          this.state.arrived[p] = Boolean(this.state.arrived[p] || packet.arrived);
          if (!packet.arrived) {
            this.state.arrived[p] = false;
            this.state.ready[p] = false;
          }
          this.persistLocal();
          this.emit();
        }
      }
      return;
    }

    if (packet.kind === 'STATE_SNAPSHOT' && packet.state) {
      if (packet.resetEpoch) {
        // Explicit evening reset
        this.state = hydrateState(packet.state);
      } else {
        this.state = mergeStates(this.state, packet.state);
      }
      // Always honor live presence arrival flags
      if (this.presenceMap.glo.arrived) this.state.arrived.glo = true;
      if (this.presenceMap.chris.arrived) this.state.arrived.chris = true;
      this.persistLocal();
      this.emit();
      return;
    }

    if (packet.kind === 'ACTION' && packet.actionId) {
      if (this.seenActions.has(packet.actionId)) return;
      this.seenActions.add(packet.actionId);

      this.state = reduceDateAction(this.state, {
        type: packet.type,
        payload: packet.payload,
        person: packet.person,
        now: packet.now || Date.now()
      });

      if (this.presenceMap.glo.arrived && packet.type !== 'LOGOUT_PERSON') {
        this.state.arrived.glo = true;
      }
      if (this.presenceMap.chris.arrived && packet.type !== 'LOGOUT_PERSON') {
        this.state.arrived.chris = true;
      }

      this.persistLocal();
      this.emit();
      return;
    }

    if (packet.kind === 'SYNC_REQUEST' && packet.fromClient !== this.clientId) {
      // Partner just opened or refreshed the page — share our state & presence
      if ((this.state.rev || 0) > 0 || this.state.meetLink) {
        this.publishPacket(
          this.stateTopic,
          {
            kind: 'STATE_SNAPSHOT',
            state: this.state,
            fromClient: this.clientId,
            ts: Date.now()
          },
          true
        );
      }
      this.publishPresence(true, true);
    }
  }

  async dispatchAction(type, payload = {}) {
    if (type === 'START_DATE') {
      const gloHere = this.state.arrived.glo || this.presenceMap.glo.arrived;
      const chrisHere = this.state.arrived.chris || this.presenceMap.chris.arrived;
      if (!gloHere || !chrisHere) {
        if (!payload.allowSoloPreview) {
          throw new Error('Waiting for both Glo and Chris to sign in first before starting.');
        }
      }
    }

    if (type === 'LOGOUT_PERSON') {
      this.presenceMap[this.person] = { arrived: false, online: false, ts: Date.now() };
      await this.publishPresence(false, false);
    }

    const actionPacket = {
      kind: 'ACTION',
      actionId: `${this.clientId}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      type,
      payload,
      person: this.person,
      now: Date.now()
    };

    this.seenActions.add(actionPacket.actionId);
    this.state = reduceDateAction(this.state, actionPacket);
    this.persistLocal();
    this.emit();

    await this.publishPacket(this.actionTopic, actionPacket, false);
    await this.publishPacket(
      this.stateTopic,
      {
        kind: 'STATE_SNAPSHOT',
        state: this.state,
        resetEpoch: type === 'RESET_EVENING' || type === 'LOGOUT_PERSON',
        fromClient: this.clientId,
        ts: Date.now()
      },
      true
    );

    return this.state;
  }

  persistLocal() {
    try {
      localStorage.setItem(LOCAL_STATE_CACHE_KEY, JSON.stringify(this.state));
    } catch (_) {}
  }

  getPresenceSnapshot() {
    const now = Date.now();
    const gloFresh =
      this.person === 'glo' ||
      (this.presenceMap.glo.online && now - (this.presenceMap.glo.ts || 0) < 45000);
    const chrisFresh =
      this.person === 'chris' ||
      (this.presenceMap.chris.online && now - (this.presenceMap.chris.ts || 0) < 45000);

    return {
      gloOnline: Boolean(gloFresh),
      chrisOnline: Boolean(chrisFresh)
    };
  }

  emit() {
    const mergedState = {
      ...this.state,
      arrived: {
        glo: Boolean(this.state.arrived.glo || this.presenceMap.glo.arrived),
        chris: Boolean(this.state.arrived.chris || this.presenceMap.chris.arrived)
      }
    };
    this.onUpdate({
      state: mergedState,
      presence: this.getPresenceSnapshot()
    });
  }

  destroy() {
    this.destroyed = true;
    clearInterval(this.heartbeatTimer);
    if (this.bc) {
      try {
        this.bc.close();
      } catch (_) {}
    }
    for (const client of this.clients) {
      try {
        client.end(true);
      } catch (_) {}
    }
    this.clients = [];
  }
}
