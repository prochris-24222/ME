import React, { useState } from 'react';
import { useDate } from '../context/DateContext';
import { DATE_PLAN } from '../data/datePlan';
import { WORLD_CITIES } from '../data/worldCities';
import { downloadKeepsakeBook } from '../utils/keepsakeExport';

export default function KeepsakePage() {
  const { serverState, sendAction } = useDate();
  const [viewMode, setViewMode] = useState('scrapbook'); // 'scrapbook' | 'poster'

  if (!serverState) return null;

  const stampedCityObjects = (serverState.travel?.stampedCities || [])
    .map((id) => WORLD_CITIES.find((c) => c.id === id))
    .filter(Boolean);

  return (
    <div className="page-shell">
      <section className="section-intro-paper">
        <p className="eyebrow-stamp">CHECKLIST, MEMORIES &amp; SURPRISE POSTER</p>
        <h1 className="section-serif-title">Tonight&rsquo;s Keepsake Room</h1>
        <p className="section-serif-sub">
          Everything you ready before 7 PM, every city you stamp, and your printable surprise date-night poster.
        </p>

        <div className="act-filter-bar">
          <button
            type="button"
            className={`prog-tab ${viewMode === 'scrapbook' ? 'active' : ''}`}
            onClick={() => setViewMode('scrapbook')}
          >
            Prep Checklist &amp; Live Memory Book
          </button>
          <button
            type="button"
            className={`prog-tab ${viewMode === 'poster' ? 'active' : ''}`}
            onClick={() => setViewMode('poster')}
          >
            Surprise Evening Poster
          </button>
        </div>
      </section>

      {viewMode === 'scrapbook' ? (
        <div className="two-column-scrapbook">
          {/* Left: 9-Item Preparation Checklist */}
          <article className="scrapbook-paper-card">
            <span className="tape-strip" aria-hidden="true"></span>
            <p className="eyebrow-stamp">BEFORE 7:00 PM</p>
            <h2 className="section-serif-title">Preparation Checklist</h2>
            <p className="slip-sub">Synced live across Glo &amp; Chris&rsquo;s screens:</p>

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
          </article>

          {/* Right: Live Evening Memory Snapshot */}
          <article className="scrapbook-paper-card">
            <span className="tape-strip" aria-hidden="true"></span>
            <p className="eyebrow-stamp">WRITTEN TONIGHT</p>
            <h2 className="section-serif-title">Our Evening Memory Book</h2>

            <div className="memory-summary-stack">
              <div className="memory-entry">
                <span className="eyebrow-stamp">PASSPORT STAMPS ({stampedCityObjects.length})</span>
                <p>
                  {stampedCityObjects.length > 0
                    ? stampedCityObjects.map((c) => `${c.name} (${c.country})`).join(' · ')
                    : 'Visit the Virtual Cities page to stamp your first destination together.'}
                </p>
              </div>

              <div className="memory-entry">
                <span className="eyebrow-stamp">OUR PARALLEL UNIVERSE</span>
                <p>
                  <strong>{serverState.parallelUniverse.eraOrWorld || 'Yet to be written'}</strong>
                  {serverState.parallelUniverse.howWeMet && ` — ${serverState.parallelUniverse.howWeMet}`}
                </p>
              </div>

              <div className="memory-entry">
                <span className="eyebrow-stamp">CINEMA UNDER THE STARS</span>
                <p>
                  {serverState.cinema.movieTitle
                    ? `${serverState.cinema.movieTitle} (Glo: ${serverState.cinema.ratings.glo || '–'}★, Chris: ${
                        serverState.cinema.ratings.chris || '–'
                      }★)`
                    : 'Choose your film in Chapter IX.'}
                </p>
              </div>

              <div className="memory-entry">
                <span className="eyebrow-stamp">DREAM WEEKEND BLUEPRINT</span>
                <p>
                  {serverState.dreamLife.destination || serverState.dreamLife.home
                    ? `${serverState.dreamLife.destination || ''} · ${serverState.dreamLife.home || ''} · ${
                        serverState.dreamLife.food || ''
                      }`
                    : 'Plan your imaginary weekend in Chapter XIV.'}
                </p>
              </div>

              <div className="memory-entry">
                <span className="eyebrow-stamp">SECRET SOUNDTRACK</span>
                <p>
                  Glo: <em>{serverState.soundtrack.gloSong || '—'}</em> &nbsp;|&nbsp; Chris:{' '}
                  <em>{serverState.soundtrack.chrisSong || '—'}</em>
                </p>
              </div>
            </div>

            <hr className="fine-rule" />

            <div className="keepsake-actions">
              <button
                type="button"
                className="crimson-ribbon-btn"
                onClick={() => downloadKeepsakeBook(serverState)}
              >
                Download Complete Memory Letter (.txt)
              </button>

              <button
                type="button"
                className="text-ink-link danger-ink"
                onClick={() => {
                  if (
                    window.confirm(
                      'Reset ticked items and scores for a fresh evening? (Your Google Meet link stays saved.)'
                    )
                  ) {
                    sendAction('RESET_EVENING');
                  }
                }}
              >
                Reset evening slate (keeps Google Meet link)
              </button>
            </div>
          </article>
        </div>
      ) : (
        <div>
          <div className="poster-controls">
            <button type="button" className="brass-action-btn" onClick={() => window.print()}>
              Print or Save Surprise Poster as PDF
            </button>
          </div>

          <article className="keepsake-poster">
            <div className="keepsake-poster__frame">
              <p className="poster-top-note">GLO &amp; CHRIS &middot; 7:00 PM TO 11:00 PM &middot; GOOGLE MEET</p>
              <h2 className="poster-headline">{DATE_PLAN.headline}</h2>
              <p className="poster-subtitle">&ldquo;{DATE_PLAN.tagline}&rdquo;</p>

              <div className="poster-schedule-columns">
                {DATE_PLAN.schedule.map((s) => (
                  <div key={s.slug} className="poster-item">
                    <div className="poster-item__time">
                      CHAPTER {s.chapter} &middot; {s.time}
                    </div>
                    <div className="poster-item__title">{s.event}</div>
                    <p className="poster-item__desc">
                      {s.how_to_play ? s.how_to_play.join(' ') : (s.games || []).join(' · ')}
                    </p>
                  </div>
                ))}
              </div>

              <div className="poster-bonus-band">
                <h3>Eight Bonus Parlour Games &amp; Twelve World Cities</h3>
                <div className="poster-bonus-list">
                  {DATE_PLAN.bonus_activities.map((b) => (
                    <span key={b.numeral}>&bull; {b.name}</span>
                  ))}
                </div>
              </div>

              <footer className="poster-footer">
                <p>&ldquo;{DATE_PLAN.footer}&rdquo;</p>
              </footer>
            </div>
          </article>
        </div>
      )}
    </div>
  );
}
