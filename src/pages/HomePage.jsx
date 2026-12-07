import React from 'react';
import { Link } from 'react-router-dom';
import { useDate } from '../context/DateContext';
import { DATE_PLAN } from '../data/datePlan';
import { WORLD_CITIES } from '../data/worldCities';

export default function HomePage() {
  const { serverState, sendAction } = useDate();

  if (!serverState) return null;

  const activeIdx = serverState.activeEventIndex || 0;
  const activeEvent = DATE_PLAN.schedule[activeIdx] || DATE_PLAN.schedule[0];
  const nextEvent = DATE_PLAN.schedule[Math.min(15, activeIdx + 1)];
  const pinnedCity =
    WORLD_CITIES.find((c) => c.id === serverState.travel?.activeCityId) || WORLD_CITIES[0];

  return (
    <div className="page-shell">
      {/* Editorial Hero Masthead */}
      <section className="hero-editorial-card">
        <div className="masthead-border">
          <p className="eyebrow-stamp">
            GLO &amp; CHRIS &middot; {DATE_PLAN.date.start} &ndash; {DATE_PLAN.date.end} &middot; VIA GOOGLE MEET
          </p>
          <h1 className="masthead-title">{DATE_PLAN.headline}</h1>
          <p className="masthead-tagline">&ldquo;{DATE_PLAN.tagline}&rdquo;</p>

          <div className="ornament-divider" aria-hidden="true">
            <span></span>
            <svg viewBox="0 0 40 16" width="38" height="15">
              <path
                d="M2 8 C10 8, 13 2, 20 2 C27 2, 30 8, 38 8 C30 8, 27 14, 20 14 C13 14, 10 8, 2 8 Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.1"
              />
              <circle cx="20" cy="8" r="2.1" fill="currentColor" />
            </svg>
            <span></span>
          </div>

          {/* Live Synced Spotlight Row */}
          <div className="overview-spotlight-grid">
            <div className="spotlight-panel">
              <span className="eyebrow-stamp">CURRENTLY TOGETHER ON</span>
              <h3>
                Chapter {activeEvent.chapter}: {activeEvent.event}
              </h3>
              <p className="spotlight-time">{activeEvent.time}</p>
              <p className="spotlight-desc">{activeEvent.how_to_play?.[0] || 'Late-night parlour games together.'}</p>
              <div className="spotlight-actions">
                <Link to={`/events/${activeEvent.slug}`} className="crimson-ribbon-btn" style={{ textDecoration: 'none' }}>
                  Open Chapter Stage &rarr;
                </Link>
                {activeIdx < 15 && (
                  <button
                    type="button"
                    className="ink-outline-btn"
                    onClick={() => sendAction('SET_ACTIVE_EVENT', { index: activeIdx + 1 })}
                  >
                    Next: {nextEvent.event}
                  </button>
                )}
              </div>
            </div>

            <div className="spotlight-panel spotlight-panel--city">
              <div
                className="spotlight-city-thumb"
                style={{ backgroundImage: `url(${pinnedCity.image})` }}
              >
                <div className="spotlight-city-overlay">
                  <span className="eyebrow-stamp" style={{ color: '#f5d9a8' }}>
                    TONIGHT&rsquo;S VIRTUAL FLIGHT
                  </span>
                  <h3>
                    {pinnedCity.name}, {pinnedCity.country}
                  </h3>
                  <p>{pinnedCity.epithet}</p>
                </div>
              </div>
              <div className="spotlight-city-footer">
                <span>{serverState.travel?.stampedCities?.length || 0} of 12 cities stamped</span>
                <Link to="/cities" className="brass-action-btn">
                  Explore 12 Cities &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Four Modern Room Portals */}
      <section className="portal-grid" aria-label="Explore evening rooms">
        <Link to="/events" className="room-portal-card">
          <span className="eyebrow-stamp">ROOM I &middot; 7:00–11:00 PM</span>
          <h2>Tonight&rsquo;s 16 Events</h2>
          <p>
            Every chapter from <em>The Grand Entrance</em> to <em>The Final Chapter</em>, with interactive tools &amp; individual stage pages.
          </p>
          <span className="portal-cta">
            {serverState.completedEvents.length} of 16 savoured &rarr;
          </span>
        </Link>

        <Link to="/cities" className="room-portal-card">
          <span className="eyebrow-stamp">ROOM II &middot; WORLD ATLAS</span>
          <h2>Virtual Cities Tour</h2>
          <p>
            Wander Paris, Tokyo, Venice, New York, Santorini, Kyoto &amp; six more breathtaking cities via 3D Earth, Street View &amp; 4K night walks.
          </p>
          <span className="portal-cta">Open World Atlas &rarr;</span>
        </Link>

        <Link to="/arcade" className="room-portal-card">
          <span className="eyebrow-stamp">ROOM III &middot; WILDCARDS</span>
          <h2>Bonus Parlour Lounge</h2>
          <p>
            Eight spontaneous bonus games, a live synced random card dealer, pocket-watch timers, and your imaginary points ledger.
          </p>
          <span className="portal-cta">Draw a Parlour Card &rarr;</span>
        </Link>

        <Link to="/keepsake" className="room-portal-card">
          <span className="eyebrow-stamp">ROOM IV &middot; SOUVENIRS</span>
          <h2>Memory Book &amp; Poster</h2>
          <p>
            Before-7-PM checklist, everything you wrote and dreamed up tonight, and your printable Surprise Date-Night Poster.
          </p>
          <span className="portal-cta">View Keepsakes &rarr;</span>
        </Link>
      </section>

      {/* Complete 16-Event Quick Directory */}
      <section className="directory-paper">
        <div className="directory-header">
          <div>
            <p className="eyebrow-stamp">THE EVENING AT A GLANCE</p>
            <h2 className="section-serif-title" style={{ margin: '0.2rem 0 0' }}>
              Sixteen Chapters Across Four Hours
            </h2>
          </div>
          <Link to="/events" className="ink-outline-btn" style={{ textDecoration: 'none' }}>
            Open Full Interactive Timeline &rarr;
          </Link>
        </div>

        <div className="glance-grid">
          {DATE_PLAN.schedule.map((ev) => {
            const isNow = ev.index === activeIdx;
            const isDone = serverState.completedEvents.includes(ev.index);
            return (
              <Link
                key={ev.slug}
                to={`/events/${ev.slug}`}
                className={`glance-item ${isNow ? 'is-now' : ''} ${isDone ? 'is-done' : ''}`}
              >
                <div className="glance-item__meta">
                  <span className="glance-num">Ch. {ev.chapter}</span>
                  <span className="glance-time">{ev.time}</span>
                </div>
                <div className="glance-item__title">{ev.event}</div>
                <div className="glance-item__mood">
                  {isNow ? '● Here Together Now' : isDone ? '✓ Savoured' : ev.mood}
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
