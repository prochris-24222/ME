import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useDate } from '../context/DateContext';
import { DATE_PLAN } from '../data/datePlan';
import EventToolSlip from '../components/EventToolSlip';
import { downloadKeepsakeBook } from '../utils/keepsakeExport';

export default function EventsPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { serverState, sendAction } = useDate();
  const [selectedAct, setSelectedAct] = useState('all');

  if (!serverState) return null;

  const activeIdx = serverState.activeEventIndex || 0;

  // Dedicated Single-Event Stage Page (/events/:slug)
  if (slug) {
    const focusedEvent = DATE_PLAN.schedule.find((e) => e.slug === slug);
    if (!focusedEvent) {
      return (
        <div className="page-shell">
          <div className="section-intro-paper">
            <h2>Chapter not found</h2>
            <Link to="/events" className="crimson-ribbon-btn" style={{ textDecoration: 'none' }}>
              Back to All 16 Events
            </Link>
          </div>
        </div>
      );
    }

    const isTogether = focusedEvent.index === activeIdx;
    const isDone = serverState.completedEvents.includes(focusedEvent.index);
    const prevEvent = DATE_PLAN.schedule[focusedEvent.index - 1] || null;
    const nextEvent = DATE_PLAN.schedule[focusedEvent.index + 1] || null;

    return (
      <div className="page-shell">
        <div className="stage-breadcrumb-bar">
          <Link to="/events" className="back-to-list-link">
            &larr; All 16 Events (7:00–11:00 PM)
          </Link>

          <div className="stage-step-pills">
            {DATE_PLAN.schedule.map((ev) => (
              <Link
                key={ev.slug}
                to={`/events/${ev.slug}`}
                className={`mini-step-dot ${ev.slug === slug ? 'is-viewing' : ''} ${
                  ev.index === activeIdx ? 'is-together' : ''
                }`}
                title={`Ch. ${ev.chapter}: ${ev.event}`}
              >
                {ev.chapter}
              </Link>
            ))}
          </div>
        </div>

        <article className={`chapter-sheet chapter-sheet--stage ${isTogether ? 'is-together-now' : ''}`}>
          {isTogether && (
            <div className="together-bookmark">
              Both Glo &amp; Chris Gathered Here &middot; {focusedEvent.mood}
            </div>
          )}

          <div className="chapter-top">
            <div>
              <div className="chapter-time-row">
                <span className="chapter-numeral">Chapter {focusedEvent.chapter} of XVI</span>
                <span className="chapter-time">{focusedEvent.time}</span>
                {focusedEvent.original_game && (
                  <span className="original-wax-tag">Our Original Game</span>
                )}
              </div>
              <h1 className="chapter-title chapter-title--large">{focusedEvent.event}</h1>
            </div>

            <div className="chapter-actions">
              <button
                type="button"
                className={isTogether ? 'brass-action-btn' : 'crimson-ribbon-btn'}
                onClick={() => sendAction('SET_ACTIVE_EVENT', { index: focusedEvent.index })}
              >
                {isTogether ? 'Here Together Now' : 'Bring Both Screens Here'}
              </button>
              <button
                type="button"
                className="ink-outline-btn"
                onClick={() => sendAction('TOGGLE_EVENT_DONE', { index: focusedEvent.index })}
              >
                {isDone ? 'Savoured ✓' : 'Mark Savoured'}
              </button>
            </div>
          </div>

          {focusedEvent.how_to_play && (
            <div className="stage-rules-box">
              <span className="eyebrow-stamp">HOW WE PLAY</span>
              <ul className="how-to-list how-to-list--large">
                {focusedEvent.how_to_play.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ul>
            </div>
          )}

          <EventToolSlip
            item={focusedEvent}
            onDownloadKeepsake={() => downloadKeepsakeBook(serverState)}
          />

          <div className="stage-prev-next">
            {prevEvent ? (
              <button
                type="button"
                className="ink-outline-btn"
                onClick={() => navigate(`/events/${prevEvent.slug}`)}
              >
                &larr; Ch. {prevEvent.chapter}: {prevEvent.event}
              </button>
            ) : (
              <span />
            )}

            {nextEvent ? (
              <button
                type="button"
                className="crimson-ribbon-btn"
                onClick={() => {
                  sendAction('SET_ACTIVE_EVENT', { index: nextEvent.index });
                  navigate(`/events/${nextEvent.slug}`);
                }}
              >
                Move Together to Ch. {nextEvent.chapter}: {nextEvent.event} &rarr;
              </button>
            ) : (
              <Link to="/keepsake" className="brass-action-btn">
                Finish &amp; View Memory Book &rarr;
              </Link>
            )}
          </div>
        </article>
      </div>
    );
  }

  // Full 16-Event Programme View (/events)
  const visibleEvents =
    selectedAct === 'all'
      ? DATE_PLAN.schedule
      : DATE_PLAN.schedule.filter((e) => e.act === selectedAct);

  return (
    <div className="page-shell">
      <section className="section-intro-paper">
        <p className="eyebrow-stamp">7:00 PM TO 11:00 PM &middot; COMPLETE PROGRAMME</p>
        <h1 className="section-serif-title">Tonight&rsquo;s Sixteen Events</h1>
        <p className="section-serif-sub">
          Open any chapter in its own focused Stage Page, or play right down the evening timeline together.
        </p>

        {/* Four-Act Filter Pills */}
        <div className="act-filter-bar">
          {DATE_PLAN.acts.map((act) => (
            <button
              key={act.id}
              type="button"
              className={`prog-tab ${selectedAct === act.id ? 'active' : ''}`}
              onClick={() => setSelectedAct(act.id)}
            >
              {act.label}
            </button>
          ))}
        </div>
      </section>

      {/* Handwritten Margin Reminders */}
      <aside className="gentle-reminder-strip">
        <p className="handwritten-note-lead">A quiet note in the margin&hellip;</p>
        <ul className="reminders-inline-list">
          {DATE_PLAN.reminders.map((r, i) => (
            <li key={i}>{r}</li>
          ))}
        </ul>
      </aside>

      {/* Events List */}
      <div className="schedule-timeline">
        {visibleEvents.map((item) => {
          const isTogether = item.index === activeIdx;
          const isDone = serverState.completedEvents.includes(item.index);

          return (
            <article
              key={item.slug}
              className={`chapter-sheet ${isTogether ? 'is-together-now' : ''} ${
                isDone ? 'is-completed' : ''
              }`}
            >
              {isTogether && (
                <div className="together-bookmark">
                  Currently Here Together &middot; {item.mood}
                </div>
              )}

              <div className="chapter-top">
                <div>
                  <div className="chapter-time-row">
                    <span className="chapter-numeral">Chapter {item.chapter}</span>
                    <span className="chapter-time">{item.time}</span>
                    {item.original_game && (
                      <span className="original-wax-tag">Our Original Game</span>
                    )}
                  </div>
                  <h2 className="chapter-title">
                    <Link to={`/events/${item.slug}`} className="chapter-title-link">
                      {item.event}
                    </Link>
                  </h2>
                </div>

                <div className="chapter-actions">
                  <Link
                    to={`/events/${item.slug}`}
                    className="brass-action-btn"
                    style={{ textDecoration: 'none' }}
                  >
                    Open Stage &rarr;
                  </Link>
                  <button
                    type="button"
                    className="ink-outline-btn"
                    onClick={() => sendAction('SET_ACTIVE_EVENT', { index: item.index })}
                  >
                    {isTogether ? 'Here Together' : 'Gather Here'}
                  </button>
                  <button
                    type="button"
                    className="ink-outline-btn"
                    onClick={() => sendAction('TOGGLE_EVENT_DONE', { index: item.index })}
                  >
                    {isDone ? 'Savoured ✓' : 'Mark Savoured'}
                  </button>
                </div>
              </div>

              {item.how_to_play && (
                <ul className="how-to-list">
                  {item.how_to_play.map((step, idx) => (
                    <li key={idx}>{step}</li>
                  ))}
                </ul>
              )}

              <EventToolSlip
                item={item}
                onDownloadKeepsake={() => downloadKeepsakeBook(serverState)}
              />
            </article>
          );
        })}
      </div>
    </div>
  );
}
