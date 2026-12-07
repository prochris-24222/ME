import React from 'react';
import { Link } from 'react-router-dom';
import { useDate } from '../context/DateContext';
import { DATE_PLAN } from '../data/datePlan';

export default function ArcadePage() {
  const { serverState, watchDisplay, sendAction } = useDate();

  if (!serverState) return null;

  const drawnIdx = serverState.drawnBonusIndex;
  const drawnCard = typeof drawnIdx === 'number' ? DATE_PLAN.bonus_activities[drawnIdx] : null;

  function drawRandomBonus() {
    const idx = Math.floor(Math.random() * DATE_PLAN.bonus_activities.length);
    sendAction('DRAW_BONUS_CARD', { index: idx });
  }

  return (
    <div className="page-shell">
      <section className="section-intro-paper">
        <p className="eyebrow-stamp">SPONTANEOUS DETOURS &middot; PARLOUR LOUNGE</p>
        <h1 className="section-serif-title">The Bonus Parlour Deck</h1>
        <p className="section-serif-sub">
          Eight playful extra games tucked under the napkin. Draw a random wildcard onto both screens anytime the mood strikes.
        </p>

        <div className="gate-buttons">
          <button type="button" className="crimson-ribbon-btn" onClick={drawRandomBonus}>
            Deal a Random Card for Both of Us
          </button>
          {drawnCard && (
            <button
              type="button"
              className="ink-outline-btn"
              onClick={() => sendAction('DRAW_BONUS_CARD', { index: null })}
            >
              Clear Drawn Card
            </button>
          )}
        </div>

        {drawnCard && (
          <div className="drawn-spotlight-banner">
            <span className="eyebrow-stamp">CURRENTLY DRAWN ON BOTH SCREENS &middot; CARD {drawnCard.numeral}</span>
            <h3>{drawnCard.name}</h3>
            <p>{drawnCard.instructions}</p>
            {drawnCard.isCityPortal && (
              <Link to="/cities" className="brass-action-btn" style={{ marginTop: '0.5rem' }}>
                Launch Virtual Cities Atlas &rarr;
              </Link>
            )}
          </div>
        )}
      </section>

      {/* Scoreboard & Pocket Watch Strip */}
      <section className="two-column-scrapbook" style={{ marginBottom: '1.75rem' }}>
        <article className="scrapbook-paper-card">
          <p className="eyebrow-stamp">PLAYFUL RIVALRY</p>
          <h2 className="slip-heading">Imaginary Points Ledger</h2>
          <div className="large-scoreboard">
            <div className="large-score-col">
              <h3>Glo</h3>
              <div className="large-score-num">{serverState.scores.glo || 0}</div>
              <div className="score-btn-pair">
                <button
                  type="button"
                  className="ink-outline-btn"
                  onClick={() => sendAction('ADJUST_SCORE', { who: 'glo', delta: -1 })}
                >
                  &minus;1
                </button>
                <button
                  type="button"
                  className="brass-action-btn"
                  onClick={() => sendAction('ADJUST_SCORE', { who: 'glo', delta: 1 })}
                >
                  +1 pt
                </button>
              </div>
            </div>

            <div className="large-score-col">
              <h3>Chris</h3>
              <div className="large-score-num">{serverState.scores.chris || 0}</div>
              <div className="score-btn-pair">
                <button
                  type="button"
                  className="ink-outline-btn"
                  onClick={() => sendAction('ADJUST_SCORE', { who: 'chris', delta: -1 })}
                >
                  &minus;1
                </button>
                <button
                  type="button"
                  className="brass-action-btn"
                  onClick={() => sendAction('ADJUST_SCORE', { who: 'chris', delta: 1 })}
                >
                  +1 pt
                </button>
              </div>
            </div>
          </div>
        </article>

        <article className="scrapbook-paper-card">
          <p className="eyebrow-stamp">SYNCED PARLOUR TIMERS</p>
          <h2 className="slip-heading">Shared Pocket Watch</h2>
          <p className="slip-sub">
            Great for <em>The 60-Second Portrait</em>, <em>The 60-Second Artist</em>, and <em>The Fake Advertisement</em>.
          </p>
          <div className="big-watch-face">{watchDisplay}</div>
          <div className="gate-buttons">
            {[
              [30, '30s Sprint'],
              [60, '60s Portrait'],
              [90, '90s Story'],
              [180, '3m Round']
            ].map(([sec, label]) => (
              <button
                key={sec}
                type="button"
                className="ink-outline-btn"
                onClick={() => sendAction('START_TIMER', { seconds: sec, label })}
              >
                {label}
              </button>
            ))}
            <button
              type="button"
              className="text-ink-link"
              onClick={() => sendAction('RESET_TIMER')}
            >
              Reset
            </button>
          </div>
        </article>
      </section>

      {/* 8 Bonus Parlour Cards */}
      <div className="bonus-cards-grid">
        {DATE_PLAN.bonus_activities.map((b, idx) => {
          const isDrawn = drawnIdx === idx;
          return (
            <article
              key={b.numeral}
              className={`parlour-playing-card ${isDrawn ? 'is-drawn' : ''}`}
              onClick={() => sendAction('DRAW_BONUS_CARD', { index: isDrawn ? null : idx })}
            >
              <div className="parlour-playing-card__inner">
                <div>
                  <span className="card-corner-num">CARD NO. {b.numeral}</span>
                  <h3>{b.name}</h3>
                  <p>{b.instructions}</p>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                  <span className="eyebrow-stamp">
                    {isDrawn ? '★ Active on Table' : 'Tap to Spotlight'}
                  </span>
                  {b.isCityPortal && (
                    <Link
                      to="/cities"
                      className="text-ink-link"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Open Cities &rarr;
                    </Link>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
