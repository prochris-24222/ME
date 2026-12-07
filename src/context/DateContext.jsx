import React, { createContext, useContext, useEffect, useRef, useState, useCallback } from 'react';
import { CloudDateSync, verifySharedCredentials } from '../sync/cloudSync';

const DateContext = createContext(null);

const STORAGE_SESSION_KEY = 'glo_chris_cloud_session_v2';

function loadSavedSession() {
  try {
    const raw = localStorage.getItem(STORAGE_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      (parsed.person === 'glo' || parsed.person === 'chris') &&
      parsed.roomId &&
      parsed.passKey
    ) {
      return parsed;
    }
  } catch (_) {}
  return null;
}

export function DateProvider({ children }) {
  const [session, setSession] = useState(() => loadSavedSession());
  const [serverState, setServerState] = useState(null);
  const [presence, setPresence] = useState({ gloOnline: false, chrisOnline: false });
  const [soloPreview, setSoloPreview] = useState(false);
  const [whisper, setWhisper] = useState('');
  const [watchDisplay, setWatchDisplay] = useState('01:00');
  const [cinemaCountdownText, setCinemaCountdownText] = useState('');
  const [loadingSession, setLoadingSession] = useState(() => Boolean(loadSavedSession()));

  const syncRef = useRef(null);
  const lastWhisperAtRef = useRef(0);
  const whisperTimerRef = useRef(null);
  const stateRef = useRef(null);

  const showWhisper = useCallback((msg) => {
    setWhisper(msg);
    clearTimeout(whisperTimerRef.current);
    whisperTimerRef.current = setTimeout(() => {
      setWhisper('');
    }, 4800);
  }, []);

  const handleSyncUpdate = useCallback(
    ({ state, presence: pres }) => {
      if (!state) return;
      stateRef.current = state;
      setServerState(state);
      if (pres) setPresence(pres);
      setLoadingSession(false);

      const w = state.lastWhisper;
      if (w && w.at && w.at > lastWhisperAtRef.current) {
        const ageMs = Date.now() - w.at;
        if (lastWhisperAtRef.current !== 0 || ageMs < 9000) {
          showWhisper(`${w.from} ${w.message}`);
        }
        lastWhisperAtRef.current = w.at;
      }
    },
    [showWhisper]
  );

  // Connect or tear down CloudDateSync whenever session changes
  useEffect(() => {
    if (!session) {
      setLoadingSession(false);
      setServerState(null);
      return;
    }

    const client = new CloudDateSync({
      person: session.person,
      roomId: session.roomId,
      passKey: session.passKey,
      onUpdate: handleSyncUpdate
    });
    syncRef.current = client;
    client.start();

    return () => {
      client.destroy();
      if (syncRef.current === client) {
        syncRef.current = null;
      }
    };
  }, [session, handleSyncUpdate]);

  const login = useCallback(async ({ person, username, password }) => {
    const cleanPerson = String(person || '').trim().toLowerCase();
    if (cleanPerson !== 'glo' && cleanPerson !== 'chris') {
      throw new Error('Please choose whether you are Glo or Chris.');
    }

    const verified = await verifySharedCredentials(username, password);
    if (!verified) {
      throw new Error(
        'Those details did not unlock the seal. Remember to use your shared username (Ayla) & password.'
      );
    }

    const nextSession = {
      person: cleanPerson,
      roomId: verified.roomId,
      passKey: verified.passKey
    };
    localStorage.setItem(STORAGE_SESSION_KEY, JSON.stringify(nextSession));
    setSession(nextSession);
    return nextSession;
  }, []);

  const sendAction = useCallback(
    async (type, payload = {}) => {
      if (!syncRef.current) return null;
      try {
        return await syncRef.current.dispatchAction(type, payload);
      } catch (err) {
        showWhisper(err.message || 'Could not update right now.');
        return null;
      }
    },
    [showWhisper]
  );

  const logout = useCallback(async () => {
    if (syncRef.current) {
      try {
        await syncRef.current.dispatchAction('LOGOUT_PERSON');
      } catch (_) {}
      syncRef.current.destroy();
      syncRef.current = null;
    }
    localStorage.removeItem(STORAGE_SESSION_KEY);
    setSoloPreview(false);
    setSession(null);
    setServerState(null);
  }, []);

  // Synced ticking clocks (Pocket Watch + 5-sec Cinema Play Clapper)
  useEffect(() => {
    const id = setInterval(() => {
      const st = stateRef.current;
      if (!st) return;
      const now = Date.now();

      if (st.timer && st.timer.running && st.timer.endsAt) {
        const remMs = Math.max(0, st.timer.endsAt - now);
        const totalSec = Math.ceil(remMs / 1000);
        const mins = String(Math.floor(totalSec / 60)).padStart(2, '0');
        const secs = String(totalSec % 60).padStart(2, '0');
        setWatchDisplay(totalSec > 0 ? `${mins}:${secs}` : 'Time!');
      } else {
        setWatchDisplay('01:00');
      }

      if (st.cinema && st.cinema.countdownEndsAt) {
        const diff = st.cinema.countdownEndsAt - now;
        if (diff > 0) {
          setCinemaCountdownText(`Get ready to press Play together in ${Math.ceil(diff / 1000)}…`);
        } else if (diff > -4500) {
          setCinemaCountdownText('PRESS PLAY NOW!');
        } else {
          setCinemaCountdownText('');
        }
      } else {
        setCinemaCountdownText('');
      }
    }, 200);

    return () => clearInterval(id);
  }, []);

  const myPerson = session?.person || '';
  const token = session ? `${session.person}.${session.roomId}` : '';
  const meName = myPerson === 'glo' ? 'Glo' : 'Chris';
  const partnerKey = myPerson === 'glo' ? 'chris' : 'glo';
  const partnerName = myPerson === 'glo' ? 'Chris' : 'Glo';

  return (
    <DateContext.Provider
      value={{
        token,
        myPerson,
        meName,
        partnerKey,
        partnerName,
        serverState,
        presence,
        soloPreview,
        setSoloPreview,
        whisper,
        showWhisper,
        watchDisplay,
        cinemaCountdownText,
        loadingSession,
        login,
        logout,
        sendAction
      }}
    >
      {children}
    </DateContext.Provider>
  );
}

export function useDate() {
  return useContext(DateContext);
}
