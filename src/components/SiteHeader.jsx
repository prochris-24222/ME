import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useDate } from '../context/DateContext';

export default function SiteHeader() {
  const {
    meName,
    serverState,
    presence,
    watchDisplay,
    setSoloPreview,
    logout,
    sendAction
  } = useDate();

  const [editingMeet, setEditingMeet] = useState(false);
  const [meetDraft, setMeetDraft] = useState('');

  if (!serverState) return null;

  const gloHere = serverState.arrived.glo || presence.gloOnline;
  const chrisHere = serverState.arrived.chris || presence.chrisOnline;
  const hasMeet = Boolean(serverState.meetLink);

  function handleSaveMeet(e) {
    e.preventDefault();
    sendAction('SET_MEET_LINK', { meetLink: meetDraft });
    setEditingMeet(false);
  }

  function sendSweetWhisper() {
    const notes = [
      'sent a quiet smile across the screen.',
      'is so glad tonight is with you.',
      'clinked glasses with you from afar.',
      'says: same screen, different place, one heart.'
    ];
    sendAction('SEND_WHISPER', {
      message: notes[Math.floor(Math.random() * notes.length)]
    });
  }

  return (
    <header className="site-chrome">
      {/* Top Status & Google Meet Bar */}
      <div className="evening-ribbon">
        <div className="evening-ribbon__inner">
          <div className="ribbon-presence">
            <span className="signed-in-tag">You: {meName}</span>
            <span className={`presence-dot-wrap ${gloHere ? 'is-online' : ''}`}>
              <span className="candle-dot"></span> Glo
            </span>
            <span className="presence-amp">&amp;</span>
            <span className={`presence-dot-wrap ${chrisHere ? 'is-online' : ''}`}>
              <span className="candle-dot"></span> Chris
            </span>
            <button type="button" onClick={sendSweetWhisper} className="whisper-mini-btn">
              Send love note
            </button>
          </div>

          {/* Center Google Meet Room Slot */}
          <div className="ribbon-meet">
            {hasMeet && !editingMeet ? (
              <div className="ribbon-meet-display">
                <a
                  href={serverState.meetLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="join-meet-pill"
                >
                  <span className="live-amber-dot"></span>
                  Join Our Google Meet
                </a>
                <button
                  type="button"
                  className="tiny-link-btn"
                  onClick={() => {
                    setMeetDraft(serverState.meetLink);
                    setEditingMeet(true);
                  }}
                >
                  Edit
                </button>
              </div>
            ) : (
              <form onSubmit={handleSaveMeet} className="ribbon-meet-form">
                <input
                  type="text"
                  value={meetDraft}
                  onChange={(e) => setMeetDraft(e.target.value)}
                  placeholder="Paste Google Meet link here anytime..."
                  aria-label="Google Meet link"
                />
                <button type="submit" className="tiny-save-btn">
                  Pin Link
                </button>
                {hasMeet && (
                  <button
                    type="button"
                    className="tiny-link-btn"
                    onClick={() => setEditingMeet(false)}
                  >
                    Cancel
                  </button>
                )}
              </form>
            )}
          </div>

          {/* Right: Synced Watch & Imaginary Points */}
          <div className="ribbon-ledger">
            <div className="ribbon-watch" title="Synced 60-second pocket watch">
              <span className="watch-digits">{watchDisplay}</span>
              <button
                type="button"
                className="watch-mini-trigger"
                onClick={() => sendAction('START_TIMER', { seconds: 60, label: '60s Watch' })}
              >
                60s
              </button>
              {serverState.timer?.running && (
                <button
                  type="button"
                  className="watch-mini-trigger"
                  onClick={() => sendAction('RESET_TIMER')}
                >
                  &times;
                </button>
              )}
            </div>

            <div className="mini-scoreboard" title="Imaginary points tally">
              <span className="score-person">
                Glo <strong>{serverState.scores.glo || 0}</strong>
                <button
                  type="button"
                  className="score-plus"
                  onClick={() => sendAction('ADJUST_SCORE', { who: 'glo', delta: 1 })}
                >
                  +
                </button>
              </span>
              <span className="score-divider">|</span>
              <span className="score-person">
                Chris <strong>{serverState.scores.chris || 0}</strong>
                <button
                  type="button"
                  className="score-plus"
                  onClick={() => sendAction('ADJUST_SCORE', { who: 'chris', delta: 1 })}
                >
                  +
                </button>
              </span>
            </div>

            <button
              type="button"
              className="tiny-link-btn"
              onClick={() => {
                setSoloPreview(false);
                sendAction('RETURN_TO_PARLOUR');
              }}
            >
              Parlour
            </button>
            <button type="button" className="tiny-link-btn" onClick={logout}>
              Lock
            </button>
          </div>
        </div>
      </div>

      {/* Modern Editorial Multi-Page Navigation Bar */}
      <nav className="page-nav-bar" aria-label="Date night pages">
        <div className="page-nav-bar__inner">
          <NavLink to="/" end className="brand-monogram">
            <span className="brand-monogram__crest">G &amp; C</span>
            <span className="brand-monogram__sub">7 PM Date Night</span>
          </NavLink>

          <div className="page-nav-links">
            <NavLink to="/" end className={({ isActive }) => `nav-chapter-link ${isActive ? 'is-current' : ''}`}>
              Evening Overview
            </NavLink>
            <NavLink to="/events" className={({ isActive }) => `nav-chapter-link ${isActive ? 'is-current' : ''}`}>
              Tonight&rsquo;s 16 Events
            </NavLink>
            <NavLink to="/cities" className={({ isActive }) => `nav-chapter-link ${isActive ? 'is-current' : ''}`}>
              Virtual Cities
              {serverState.travel?.stampedCities?.length > 0 && (
                <span className="nav-count-pill">{serverState.travel.stampedCities.length}</span>
              )}
            </NavLink>
            <NavLink to="/arcade" className={({ isActive }) => `nav-chapter-link ${isActive ? 'is-current' : ''}`}>
              Bonus Parlour
            </NavLink>
            <NavLink to="/keepsake" className={({ isActive }) => `nav-chapter-link ${isActive ? 'is-current' : ''}`}>
              Memory Book &amp; Poster
            </NavLink>
          </div>
        </div>
      </nav>
    </header>
  );
}
