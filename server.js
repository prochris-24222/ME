const express = require('express');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 3000;

const SHARED_USERNAME = (process.env.DATE_USERNAME || 'Ayla').trim();
const SHARED_PASSWORD = (process.env.DATE_PASSWORD || 'Leizer').trim();
const SESSION_SECRET = process.env.SESSION_SECRET || 'glo-chris-candlelit-7pm-secret';

const DATA_DIR = path.join(__dirname, 'data');
const STATE_FILE = path.join(DATA_DIR, 'evening-state.json');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

function createDefaultState() {
  return {
    meetLink: '',
    meetUpdatedBy: '',
    arrived: {
      glo: false,
      chris: false
    },
    ready: {
      glo: false,
      chris: false
    },
    dateStarted: false,
    startedAt: null,
    activeEventIndex: 0,
    completedEvents: [],
    checklistDone: {},
    scores: {
      glo: 0,
      chris: 0
    },
    timer: {
      label: '60-Second Pocket Watch',
      durationSec: 60,
      endsAt: null,
      running: false
    },
    plotTwist: {
      fromGlo: ['', '', ''],
      fromGloSent: false,
      fromChris: ['', '', ''],
      fromChrisSent: false
    },
    parallelUniverse: {
      eraOrWorld: '',
      howWeMet: ''
    },
    detective: {
      questionsAsked: [false, false, false, false, false],
      mysteryHint: ''
    },
    cinema: {
      movieTitle: '',
      platform: '',
      countdownEndsAt: null,
      ratings: { glo: 0, chris: 0 },
      favoriteScene: ''
    },
    unsentLetters: {
      glo: ['', '', ''],
      chris: ['', '', '']
    },
    mindGames: {
      activeGame: '20 Questions',
      twentyQuestionsUsed: 0
    },
    missions: {
      forChris: ['', '', ''],
      chrisDone: [false, false, false],
      forGlo: ['', '', ''],
      gloDone: [false, false, false]
    },
    dreamLife: {
      destination: '',
      home: '',
      food: '',
      traditions: ''
    },
    soundtrack: {
      gloSong: '',
      gloReason: '',
      chrisSong: '',
      chrisReason: ''
    },
    finalChapter: {
      gloFavorite: '',
      gloCompliment: '',
      chrisFavorite: '',
      chrisCompliment: ''
    },
    sketchpad: {
      gloStrokeData: '',
      chrisStrokeData: '',
      revealed: false
    },
    travel: {
      activeCityId: 'paris',
      stampedCities: [],
      cityNotes: {},
      customDestinationUrl: '',
      customDestinationName: ''
    },
    drawnBonusIndex: null,
    lastWhisper: null
  };
}

function loadState() {
  try {
    if (fs.existsSync(STATE_FILE)) {
      const raw = fs.readFileSync(STATE_FILE, 'utf8');
      const parsed = JSON.parse(raw);
      const def = createDefaultState();
      return {
        ...def,
        ...parsed,
        arrived: { ...def.arrived, ...(parsed.arrived || {}) },
        ready: { ...def.ready, ...(parsed.ready || {}) },
        scores: { ...def.scores, ...(parsed.scores || {}) },
        timer: { ...def.timer, ...(parsed.timer || {}) },
        plotTwist: { ...def.plotTwist, ...(parsed.plotTwist || {}) },
        parallelUniverse: { ...def.parallelUniverse, ...(parsed.parallelUniverse || {}) },
        detective: { ...def.detective, ...(parsed.detective || {}) },
        cinema: {
          ...def.cinema,
          ...(parsed.cinema || {}),
          ratings: { ...def.cinema.ratings, ...((parsed.cinema && parsed.cinema.ratings) || {}) }
        },
        unsentLetters: { ...def.unsentLetters, ...(parsed.unsentLetters || {}) },
        mindGames: { ...def.mindGames, ...(parsed.mindGames || {}) },
        missions: { ...def.missions, ...(parsed.missions || {}) },
        dreamLife: { ...def.dreamLife, ...(parsed.dreamLife || {}) },
        soundtrack: { ...def.soundtrack, ...(parsed.soundtrack || {}) },
        finalChapter: { ...def.finalChapter, ...(parsed.finalChapter || {}) },
        sketchpad: { ...def.sketchpad, ...(parsed.sketchpad || {}) },
        travel: {
          ...def.travel,
          ...(parsed.travel || {}),
          cityNotes: { ...def.travel.cityNotes, ...((parsed.travel && parsed.travel.cityNotes) || {}) }
        }
      };
    }
  } catch (err) {
    console.error('Could not load saved state, starting fresh:', err.message);
  }
  return createDefaultState();
}

let state = loadState();

function saveState() {
  try {
    fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2), 'utf8');
  } catch (err) {
    console.error('Could not save state:', err.message);
  }
}

function makeToken(person) {
  const hmac = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(`${person}:${SHARED_USERNAME.toLowerCase()}`)
    .digest('hex');
  return `${person}.${hmac}`;
}

function verifyToken(token) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return null;
  const [person, sig] = token.split('.');
  if (person !== 'glo' && person !== 'chris') return null;
  const expected = makeToken(person).split('.')[1];
  if (sig !== expected) return null;
  return person;
}

const clients = new Set();
const lastSeen = {
  glo: 0,
  chris: 0
};

function getPresence() {
  const now = Date.now();
  const activeClients = { glo: false, chris: false };
  for (const c of clients) {
    if (c.person === 'glo' || c.person === 'chris') {
      activeClients[c.person] = true;
    }
  }
  return {
    gloOnline: activeClients.glo || now - lastSeen.glo < 25000,
    chrisOnline: activeClients.chris || now - lastSeen.chris < 25000,
    gloLastSeen: lastSeen.glo,
    chrisLastSeen: lastSeen.chris
  };
}

function getPublicPayload() {
  return {
    state,
    presence: getPresence(),
    serverTime: Date.now()
  };
}

function broadcast() {
  const payload = `data: ${JSON.stringify(getPublicPayload())}\n\n`;
  for (const client of clients) {
    try {
      client.res.write(payload);
    } catch (_) {
      clients.delete(client);
    }
  }
}

app.use(express.json({ limit: '2mb' }));

function requireAuth(req, res, next) {
  const token = req.headers['x-date-token'] || req.query.token;
  const person = verifyToken(token);
  if (!person) {
    return res.status(401).json({ error: 'Please open the invitation with your shared credentials first.' });
  }
  req.person = person;
  lastSeen[person] = Date.now();
  next();
}

app.post('/api/login', (req, res) => {
  const { username = '', password = '', person = '' } = req.body || {};
  const cleanUser = String(username).trim();
  const cleanPass = String(password).trim();
  const cleanPerson = String(person).trim().toLowerCase();

  if (cleanPerson !== 'glo' && cleanPerson !== 'chris') {
    return res.status(400).json({ error: 'Please choose whether you are Glo or Chris.' });
  }

  const userMatches = cleanUser.toLowerCase() === SHARED_USERNAME.toLowerCase();
  const passMatches = cleanPass.toLowerCase() === SHARED_PASSWORD.toLowerCase();

  if (!userMatches || !passMatches) {
    return res.status(401).json({
      error: 'Those details did not unlock the seal. Use your shared username (Ayla) & secret.'
    });
  }

  state.arrived[cleanPerson] = true;
  lastSeen[cleanPerson] = Date.now();
  saveState();
  broadcast();

  return res.json({
    token: makeToken(cleanPerson),
    person: cleanPerson,
    ...getPublicPayload()
  });
});

app.get('/api/state', requireAuth, (req, res) => {
  state.arrived[req.person] = true;
  saveState();
  res.json({
    person: req.person,
    ...getPublicPayload()
  });
});

app.get('/api/stream', requireAuth, (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders?.();

  const client = { person: req.person, res };
  clients.add(client);
  state.arrived[req.person] = true;
  lastSeen[req.person] = Date.now();
  saveState();
  broadcast();

  const keepAlive = setInterval(() => {
    try {
      res.write(': keep-alive\n\n');
    } catch (_) {
      clearInterval(keepAlive);
      clients.delete(client);
    }
  }, 15000);

  req.on('close', () => {
    clearInterval(keepAlive);
    clients.delete(client);
    broadcast();
  });
});

app.post('/api/action', requireAuth, (req, res) => {
  const { type, payload = {} } = req.body || {};
  const person = req.person;
  const displayName = person === 'glo' ? 'Glo' : 'Chris';

  switch (type) {
    case 'START_DATE': {
      const bothArrived = (state.arrived.glo && state.arrived.chris) || Boolean(payload.allowSoloPreview);
      if (!bothArrived) {
        return res.status(400).json({
          error: 'Waiting for both Glo and Chris to sign in first before opening the evening.'
        });
      }
      state.ready.glo = true;
      state.ready.chris = true;
      state.dateStarted = true;
      if (!state.startedAt) state.startedAt = Date.now();
      break;
    }

    case 'RETURN_TO_PARLOUR': {
      state.dateStarted = false;
      state.ready = { glo: false, chris: false };
      break;
    }

    case 'SET_MEET_LINK': {
      let url = String(payload.meetLink || '').trim();
      if (url && !/^https?:\/\//i.test(url)) {
        url = 'https://' + url;
      }
      state.meetLink = url;
      state.meetUpdatedBy = url ? displayName : '';
      break;
    }

    case 'SET_ACTIVE_EVENT': {
      const idx = Number(payload.index);
      if (Number.isInteger(idx) && idx >= 0 && idx < 16) {
        state.activeEventIndex = idx;
      }
      break;
    }

    case 'TOGGLE_EVENT_DONE': {
      const idx = Number(payload.index);
      if (Number.isInteger(idx) && idx >= 0 && idx < 16) {
        const exists = state.completedEvents.includes(idx);
        state.completedEvents = exists
          ? state.completedEvents.filter((i) => i !== idx)
          : [...state.completedEvents, idx];
      }
      break;
    }

    case 'TOGGLE_CHECKLIST': {
      const key = String(payload.index);
      state.checklistDone[key] = !state.checklistDone[key];
      break;
    }

    case 'ADJUST_SCORE': {
      const target = payload.who === 'glo' ? 'glo' : 'chris';
      const delta = Number(payload.delta) || 0;
      state.scores[target] = Math.max(0, (state.scores[target] || 0) + delta);
      break;
    }

    case 'START_TIMER': {
      const seconds = Math.min(900, Math.max(5, Number(payload.seconds) || 60));
      state.timer = {
        label: String(payload.label || '60-Second Pocket Watch').slice(0, 80),
        durationSec: seconds,
        endsAt: Date.now() + seconds * 1000,
        running: true
      };
      break;
    }

    case 'RESET_TIMER': {
      state.timer.running = false;
      state.timer.endsAt = null;
      break;
    }

    case 'SAVE_PLOT_WORDS': {
      const words = Array.isArray(payload.words)
        ? payload.words.slice(0, 3).map((w) => String(w || '').trim().slice(0, 40))
        : ['', '', ''];
      while (words.length < 3) words.push('');
      if (person === 'glo') {
        state.plotTwist.fromGlo = words;
        state.plotTwist.fromGloSent = Boolean(payload.send);
      } else {
        state.plotTwist.fromChris = words;
        state.plotTwist.fromChrisSent = Boolean(payload.send);
      }
      break;
    }

    case 'UPDATE_PARALLEL_UNIVERSE': {
      if (typeof payload.eraOrWorld === 'string') {
        state.parallelUniverse.eraOrWorld = payload.eraOrWorld.slice(0, 140);
      }
      if (typeof payload.howWeMet === 'string') {
        state.parallelUniverse.howWeMet = payload.howWeMet.slice(0, 800);
      }
      break;
    }

    case 'TOGGLE_DETECTIVE_CLUE': {
      const idx = Number(payload.index);
      if (Number.isInteger(idx) && idx >= 0 && idx < 5) {
        state.detective.questionsAsked[idx] = !state.detective.questionsAsked[idx];
      }
      if (payload.reset) {
        state.detective.questionsAsked = [false, false, false, false, false];
      }
      if (typeof payload.mysteryHint === 'string') {
        state.detective.mysteryHint = payload.mysteryHint.slice(0, 200);
      }
      break;
    }

    case 'UPDATE_CINEMA': {
      if (typeof payload.movieTitle === 'string') {
        state.cinema.movieTitle = payload.movieTitle.slice(0, 140);
      }
      if (typeof payload.platform === 'string') {
        state.cinema.platform = payload.platform.slice(0, 80);
      }
      if (typeof payload.favoriteScene === 'string') {
        state.cinema.favoriteScene = payload.favoriteScene.slice(0, 400);
      }
      if (typeof payload.rating === 'number') {
        state.cinema.ratings[person] = Math.min(5, Math.max(0, Math.round(payload.rating)));
      }
      if (payload.triggerSyncPlay) {
        state.cinema.countdownEndsAt = Date.now() + 5000;
      }
      break;
    }

    case 'UPDATE_UNSENT_LETTERS': {
      if (Array.isArray(payload.items)) {
        state.unsentLetters[person] = payload.items
          .slice(0, 3)
          .map((item) => String(item || '').slice(0, 400));
      }
      break;
    }

    case 'UPDATE_MIND_GAMES': {
      if (typeof payload.activeGame === 'string') {
        state.mindGames.activeGame = payload.activeGame.slice(0, 60);
      }
      if (typeof payload.delta === 'number') {
        state.mindGames.twentyQuestionsUsed = Math.min(
          20,
          Math.max(0, state.mindGames.twentyQuestionsUsed + payload.delta)
        );
      }
      if (payload.reset) {
        state.mindGames.twentyQuestionsUsed = 0;
      }
      break;
    }

    case 'UPDATE_MISSIONS': {
      if (Array.isArray(payload.missions)) {
        const clean = payload.missions.slice(0, 3).map((m) => String(m || '').slice(0, 160));
        while (clean.length < 3) clean.push('');
        if (person === 'glo') {
          state.missions.forChris = clean;
        } else {
          state.missions.forGlo = clean;
        }
      }
      if (typeof payload.toggleIndex === 'number') {
        const i = payload.toggleIndex;
        const target = payload.forWho === 'glo' ? 'gloDone' : 'chrisDone';
        if (i >= 0 && i < 3) {
          state.missions[target][i] = !state.missions[target][i];
        }
      }
      break;
    }

    case 'UPDATE_DREAM_LIFE': {
      for (const field of ['destination', 'home', 'food', 'traditions']) {
        if (typeof payload[field] === 'string') {
          state.dreamLife[field] = payload[field].slice(0, 300);
        }
      }
      break;
    }

    case 'UPDATE_SOUNDTRACK': {
      if (person === 'glo') {
        if (typeof payload.song === 'string') state.soundtrack.gloSong = payload.song.slice(0, 140);
        if (typeof payload.reason === 'string') state.soundtrack.gloReason = payload.reason.slice(0, 400);
      } else {
        if (typeof payload.song === 'string') state.soundtrack.chrisSong = payload.song.slice(0, 140);
        if (typeof payload.reason === 'string') state.soundtrack.chrisReason = payload.reason.slice(0, 400);
      }
      break;
    }

    case 'UPDATE_FINAL_CHAPTER': {
      if (person === 'glo') {
        if (typeof payload.favorite === 'string') state.finalChapter.gloFavorite = payload.favorite.slice(0, 400);
        if (typeof payload.compliment === 'string') state.finalChapter.gloCompliment = payload.compliment.slice(0, 400);
      } else {
        if (typeof payload.favorite === 'string') state.finalChapter.chrisFavorite = payload.favorite.slice(0, 400);
        if (typeof payload.compliment === 'string') state.finalChapter.chrisCompliment = payload.compliment.slice(0, 400);
      }
      break;
    }

    case 'UPDATE_SKETCH': {
      if (typeof payload.dataUrl === 'string' && payload.dataUrl.length < 750000) {
        if (person === 'glo') {
          state.sketchpad.gloStrokeData = payload.dataUrl;
        } else {
          state.sketchpad.chrisStrokeData = payload.dataUrl;
        }
      }
      if (typeof payload.revealed === 'boolean') {
        state.sketchpad.revealed = payload.revealed;
      }
      if (payload.clearAll) {
        state.sketchpad = { gloStrokeData: '', chrisStrokeData: '', revealed: false };
      }
      break;
    }

    case 'PIN_CITY': {
      const cityId = String(payload.cityId || '').trim().slice(0, 40);
      if (cityId) {
        state.travel.activeCityId = cityId;
        state.lastWhisper = {
          from: displayName,
          person,
          message: `invited you to wander ${payload.cityName || cityId} together.`,
          at: Date.now()
        };
      }
      break;
    }

    case 'TOGGLE_STAMP_CITY': {
      const cityId = String(payload.cityId || '').trim().slice(0, 40);
      if (cityId) {
        const exists = state.travel.stampedCities.includes(cityId);
        state.travel.stampedCities = exists
          ? state.travel.stampedCities.filter((c) => c !== cityId)
          : [...state.travel.stampedCities, cityId];
      }
      break;
    }

    case 'SAVE_CITY_NOTE': {
      const cityId = String(payload.cityId || '').trim().slice(0, 40);
      if (cityId && typeof payload.note === 'string') {
        state.travel.cityNotes[cityId] = payload.note.slice(0, 350);
      }
      break;
    }

    case 'SAVE_CUSTOM_FLIGHT': {
      let url = String(payload.url || '').trim();
      if (url && !/^https?:\/\//i.test(url)) url = 'https://' + url;
      state.travel.customDestinationUrl = url.slice(0, 500);
      state.travel.customDestinationName = String(payload.name || '').trim().slice(0, 80);
      break;
    }

    case 'DRAW_BONUS_CARD': {
      const idx = payload.index;
      state.drawnBonusIndex = typeof idx === 'number' ? idx : null;
      break;
    }

    case 'SEND_WHISPER': {
      const text = String(payload.message || 'is thinking of you').trim().slice(0, 120);
      state.lastWhisper = {
        from: displayName,
        person,
        message: text,
        at: Date.now()
      };
      break;
    }

    case 'LOGOUT_PERSON': {
      state.arrived[person] = false;
      state.ready[person] = false;
      lastSeen[person] = 0;
      break;
    }

    case 'RESET_EVENING': {
      const savedMeet = state.meetLink;
      const savedMeetBy = state.meetUpdatedBy;
      state = createDefaultState();
      state.meetLink = savedMeet;
      state.meetUpdatedBy = savedMeetBy;
      state.arrived[person] = true;
      break;
    }

    default:
      return res.status(400).json({ error: 'Unknown action type' });
  }

  saveState();
  broadcast();
  return res.json(getPublicPayload());
});

// Serve built React app from dist/
const distPath = path.join(__dirname, 'dist');
app.use(express.static(distPath));

app.get('*', (req, res) => {
  const indexFile = path.join(distPath, 'index.html');
  if (fs.existsSync(indexFile)) {
    return res.sendFile(indexFile);
  }
  res.status(503).send('Building evening house... Run npm run build first.');
});

app.listen(PORT, () => {
  console.log(`Glo & Chris Date Night running at http://localhost:${PORT}`);
});
