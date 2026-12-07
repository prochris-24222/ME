import React, { useState } from 'react';
import { useDate } from '../context/DateContext';
import { DATE_PLAN } from '../data/datePlan';

export default function WaitingLounge() {
  const {
    meName,
    partnerName,
    serverState,
    presence,
    setSoloPreview,
    logout,
    sendAction
  } = useDate();

  const [meetDraft, setMeetDraft] = useState(serverState?.meetLink || '');
  const [editingMeet, setEditingMeet] = useState(false);

  if (!serverState) return null;

  const gloHere = serverState.arrived.glo || presence.gloOnline;
  const chrisHere = serverState.arrived.chris || presence.chrisOnline;
  const bothHere = gloHere && chrisHere;
  const hasMeet = Boolean(serverState.meetLink);

  function saveMeet(e) {
    e.preventDefault();
    sendAction('SET_MEET_LINK', { meetLink: meetDraft });
    setEditingMeet(false);
  }

  return (
    <section className="stage">
      <div className="parlour-container">
        <article className="parlour-sheet">
          <div className="invitation-inner-border">
            <div className="parlour-topbar">
              <span className="eyebrow-stamp">TABLE FOR TWO &middot; GOOGLE MEET EVENING</span>
              <button type="button" onClick={logout} className="text-ink-link">
                Switch seat / Lock envelope
              </button>
            </div>

            <h2 className="parlour-heading">The Table Is Set</h2>
            <p className="handwritten-tagline">&ldquo;Same screen, different place, but one heart.&rdquo;</p>

            {/* Two Live Candle Seats */}
            <div className="two-seats-grid">
              <div className={`presence-card ${gloHere ? 'is-lit' : ''}`}>
                <div className="candle-illustration" aria-hidden="true">
                  <span className="flame"></span>
                  <span className="wick"></span>
                  <span className="wax-body"></span>
                </div>
                <div className="presence-meta">
                  <h3>Glo</h3>
                  <p className="presence-state">
                    {presence.gloOnline
                      ? 'Candle lit · Connected live'
                      : gloHere
                      ? 'Arrived at the table'
                      : 'Waiting for Glo to sign in…'}
                  </p>
                </div>
              </div>

              <div className={`presence-card ${chrisHere ? 'is-lit' : ''}`}>
                <div className="candle-illustration" aria-hidden="true">
                  <span className="flame"></span>
                  <span className="wick"></span>
                  <span className="wax-body"></span>
                </div>
                <div className="presence-meta">
                  <h3>Chris</h3>
                  <p className="presence-state">
                    {presence.chrisOnline
                      ? 'Candle lit · Connected live'
                      : chrisHere
                      ? 'Arrived at the table'
                      : 'Waiting for Chris to sign in…'}
                  </p>
                </div>
              </div>
            </div>

            {/* Google Meet Room Slot */}
            <div className="ticket-stub-box">
              <div className="ticket-stub-header">
                <div>
                  <span className="eyebrow-stamp">TONIGHT&rsquo;S VIDEO CALL</span>
                  <h3 className="stub-title">Google Meet Room</h3>
                </div>
                <span className="stamp-pill">
                  {hasMeet ? `Pinned by ${serverState.meetUpdatedBy || 'you'}` : 'Paste anytime'}
                </span>
              </div>

              {hasMeet && !editingMeet ? (
                <div className="meet-ready-row">
                  <a
                    href={serverState.meetLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="brass-action-btn"
                  >
                    Join Our Google Meet &rarr;
                  </a>
                  <button
                    type="button"
                    className="text-ink-link"
                    onClick={() => {
                      setMeetDraft(serverState.meetLink);
                      setEditingMeet(true);
                    }}
                  >
                    Update link
                  </button>
                </div>
              ) : (
                <form onSubmit={saveMeet} className="meet-paste-form">
                  <input
                    type="text"
                    value={meetDraft}
                    onChange={(e) => setMeetDraft(e.target.value)}
                    placeholder="Paste https://meet.google.com/... here whenever ready"
                  />
                  <button type="submit" className="ink-outline-btn">
                    Pin for Both of Us
                  </button>
                  {hasMeet && (
                    <button
                      type="button"
                      className="text-ink-link"
                      onClick={() => setEditingMeet(false)}
                    >
                      Cancel
                    </button>
                  )}
                </form>
              )}
              <p className="micro-caption">
                Paste the Google Meet link now or anytime later tonight &mdash; it syncs to both screens immediately.
              </p>
            </div>

            {/* Start Date Gate */}
            <div className="start-gate-area">
              <p className="gate-status-copy">
                {bothHere
                  ? 'Both Glo & Chris are here! Unseal the doors below to enter all sixteen events & our virtual world tour together.'
                  : `Signed in as ${meName}. Waiting for ${partnerName} to sign in with your shared credentials (Ayla)…`}
              </p>

              <div className="gate-buttons">
                <button
                  type="button"
                  className="crimson-ribbon-btn"
                  disabled={!bothHere}
                  onClick={() => sendAction('START_DATE', { allowSoloPreview: false })}
                >
                  Begin Our 7 PM Date Together
                </button>
                <button
                  type="button"
                  className="ink-outline-btn"
                  onClick={() =>
                    sendAction('SEND_WHISPER', {
                      message: 'lit a candle at our table and is waiting for you.'
                    })
                  }
                >
                  Send a Candle Flicker
                </button>
              </div>

              <button
                type="button"
                className="discreet-preview-link"
                onClick={() => setSoloPreview(true)}
              >
                Setting things up early? Peek inside &amp; explore all pages &rarr;
              </button>
            </div>
          </div>
        </article>

        {/* Preparation Checklist Side Slip */}
        <aside className="prep-slip-sheet">
          <span className="tape-strip" aria-hidden="true"></span>
          <p className="eyebrow-stamp">BEFORE 7:00 PM</p>
          <h3 className="slip-heading">Little Things to Ready</h3>
          <p className="slip-sub">Tick these off together as 7 PM gets close:</p>
          <ul className="ink-checklist">
            {DATE_PLAN.preparation_checklist.map((item, idx) => {
              const checked = Boolean(serverState.checklistDone[idx]);
              return (
                <li key={idx}>
                  <label>
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => sendAction('TOGGLE_CHECKLIST', { index: idx })}
                    />
                    <span className={checked ? 'is-checked' : ''}>{item}</span>
                  </label>
                </li>
              );
            })}
          </ul>
        </aside>
      </div>
    </section>
  );
}
