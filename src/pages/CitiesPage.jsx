import React, { useEffect, useRef, useState } from 'react';
import { useDate } from '../context/DateContext';
import { GLOBAL_TRAVEL_PORTALS, WORLD_CITIES } from '../data/worldCities';

const REGIONS = ['All Cities', 'Europe', 'Asia', 'Americas', 'Mediterranean', 'Africa'];

export default function CitiesPage() {
  const { serverState, sendAction } = useDate();
  const [region, setRegion] = useState('All Cities');
  const [noteDraft, setNoteDraft] = useState('');
  const [customName, setCustomName] = useState('');
  const [customUrl, setCustomUrl] = useState('');
  const noteTimerRef = useRef(null);

  const activeCityId = serverState?.travel?.activeCityId || 'paris';
  const featuredCity = WORLD_CITIES.find((c) => c.id === activeCityId) || WORLD_CITIES[0];

  useEffect(() => {
    if (!serverState) return;
    const saved = serverState.travel?.cityNotes?.[featuredCity.id] || '';
    if (document.activeElement?.id !== 'active-city-note-input') {
      setNoteDraft(saved);
    }
  }, [featuredCity.id, serverState]);

  if (!serverState) return null;

  const stampedCities = serverState.travel?.stampedCities || [];
  const isFeaturedStamped = stampedCities.includes(featuredCity.id);

  const filteredCities =
    region === 'All Cities'
      ? WORLD_CITIES
      : WORLD_CITIES.filter((c) => c.region === region);

  function handleNoteChange(val) {
    setNoteDraft(val);
    clearTimeout(noteTimerRef.current);
    noteTimerRef.current = setTimeout(() => {
      sendAction('SAVE_CITY_NOTE', { cityId: featuredCity.id, note: val });
    }, 450);
  }

  function handleSaveCustomFlight(e) {
    e.preventDefault();
    if (!customUrl.trim()) return;
    sendAction('SAVE_CUSTOM_FLIGHT', { name: customName || 'Our Secret Spot', url: customUrl });
    setCustomName('');
    setCustomUrl('');
  }

  return (
    <div className="page-shell">
      {/* Editorial Intro Header */}
      <section className="section-intro-paper">
        <p className="eyebrow-stamp">PASSPORT FOR TWO &middot; VIRTUAL WORLD TOUR</p>
        <h1 className="section-serif-title">Cities We&rsquo;ll Wander Together</h1>
        <p className="section-serif-sub">
          Pick a city to pin onto both of your screens, launch a 3D flyover, drop right onto a cobblestone street, or take a 4K evening walk while talking on Google Meet.
        </p>

        {/* Global Travel Portals */}
        <div className="global-portals-strip">
          {GLOBAL_TRAVEL_PORTALS.map((portal) => (
            <a
              key={portal.name}
              href={portal.url}
              target="_blank"
              rel="noopener noreferrer"
              className="portal-chip-link"
              title={portal.tagline}
            >
              <span>{portal.name}</span>
              <span aria-hidden="true">&nearr;</span>
            </a>
          ))}
        </div>
      </section>

      {/* Featured Synced City Hero */}
      <article className="featured-city-card">
        <div
          className="featured-city-visual"
          style={{ backgroundImage: `url(${featuredCity.image})` }}
        >
          <div className="featured-city-visual__overlay">
            <span className="city-pinned-ribbon">
              Currently Pinned for Glo &amp; Chris &middot; {featuredCity.coordinates}
            </span>
            <div>
              <p className="featured-city-country">{featuredCity.country}</p>
              <h2 className="featured-city-name">{featuredCity.name}</h2>
              <p className="featured-city-epithet">&ldquo;{featuredCity.epithet}&rdquo;</p>
            </div>
          </div>
        </div>

        <div className="featured-city-body">
          <div className="featured-city-cols">
            <div>
              <span className="eyebrow-stamp">EVENING ATMOSPHERE</span>
              <p className="city-atmosphere-copy">{featuredCity.atmosphere}</p>

              <div className="city-question-box">
                <span className="eyebrow-stamp">TONIGHT&rsquo;S CONVERSATION IN {featuredCity.name.toUpperCase()}</span>
                <p>&ldquo;{featuredCity.dateQuestion}&rdquo;</p>
              </div>

              <div className="city-landmarks-row">
                <span className="eyebrow-stamp">ICONIC STOPS:</span>
                {featuredCity.landmarks.map((lm) => (
                  <span key={lm} className="landmark-tag">
                    {lm}
                  </span>
                ))}
              </div>
            </div>

            <div className="featured-city-controls">
              <span className="eyebrow-stamp">LAUNCH VIRTUAL EXPERIENCE</span>
              <div className="city-launch-grid">
                <a
                  href={featuredCity.links.earth3d}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="crimson-ribbon-btn city-ext-btn"
                >
                  Fly in Google Earth 3D &nearr;
                </a>
                <a
                  href={featuredCity.links.streetView}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brass-action-btn city-ext-btn"
                >
                  Drop into Street View &nearr;
                </a>
                <a
                  href={featuredCity.links.nightWalk4k}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ink-outline-btn city-ext-btn"
                >
                  4K Evening Walk Video &nearr;
                </a>
                <a
                  href={featuredCity.links.aerialOrRadio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ink-outline-btn city-ext-btn"
                >
                  360&deg; View / Local Radio &nearr;
                </a>
              </div>

              <div className="passport-stamp-row">
                <button
                  type="button"
                  className={isFeaturedStamped ? 'brass-action-btn' : 'ink-outline-btn'}
                  onClick={() =>
                    sendAction('TOGGLE_STAMP_CITY', { cityId: featuredCity.id })
                  }
                >
                  {isFeaturedStamped
                    ? `✓ Stamped in Our Passport (${featuredCity.name})`
                    : `Stamp ${featuredCity.name} in Our Passport`}
                </button>
              </div>

              <div style={{ marginTop: '0.75rem' }}>
                <label htmlFor="active-city-note-input" className="eyebrow-stamp">
                  OUR POSTCARD NOTE FOR {featuredCity.name.toUpperCase()}
                </label>
                <textarea
                  id="active-city-note-input"
                  className="tool-textarea"
                  style={{ marginTop: '0.3rem' }}
                  value={noteDraft}
                  onChange={(e) => handleNoteChange(e.target.value)}
                  placeholder={`What will we do first when we visit ${featuredCity.name} in person?`}
                />
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Region Filter + 12 Big Beautiful Cities Grid */}
      <div className="city-filter-header">
        <div className="act-filter-bar">
          {REGIONS.map((r) => (
            <button
              key={r}
              type="button"
              className={`prog-tab ${region === r ? 'active' : ''}`}
              onClick={() => setRegion(r)}
            >
              {r}
            </button>
          ))}
        </div>
        <span className="eyebrow-stamp">
          PASSPORT STAMPS: {stampedCities.length} / {WORLD_CITIES.length}
        </span>
      </div>

      <section className="cities-atlas-grid" aria-label="World cities collection">
        {filteredCities.map((city) => {
          const isPinned = city.id === featuredCity.id;
          const isStamped = stampedCities.includes(city.id);

          return (
            <article
              key={city.id}
              className={`city-postcard ${isPinned ? 'is-pinned' : ''}`}
            >
              <div
                className="city-postcard__photo"
                style={{ backgroundImage: `url(${city.image})` }}
              >
                <div className="city-postcard__badges">
                  <span className="city-region-tag">{city.country}</span>
                  {isStamped && <span className="city-stamped-wax">VISITED</span>}
                </div>
              </div>

              <div className="city-postcard__content">
                <h3>{city.name}</h3>
                <p className="city-postcard__epithet">{city.epithet}</p>
                <p className="city-postcard__blurb">{city.atmosphere}</p>

                <div className="city-postcard__quicklinks">
                  <a href={city.links.earth3d} target="_blank" rel="noopener noreferrer">
                    3D Earth &nearr;
                  </a>
                  <a href={city.links.streetView} target="_blank" rel="noopener noreferrer">
                    Street View &nearr;
                  </a>
                  <a href={city.links.nightWalk4k} target="_blank" rel="noopener noreferrer">
                    4K Walk &nearr;
                  </a>
                </div>

                <div className="city-postcard__actions">
                  <button
                    type="button"
                    className={isPinned ? 'brass-action-btn' : 'crimson-ribbon-btn'}
                    style={{ width: '100%' }}
                    onClick={() => {
                      sendAction('PIN_CITY', { cityId: city.id, cityName: city.name });
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                  >
                    {isPinned ? 'Exploring Together Now' : `Fly Us Both to ${city.name}`}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* Custom Shared Travel Link Launcher */}
      <section className="custom-flight-card">
        <div className="custom-flight-flex">
          <div>
            <p className="eyebrow-stamp">ANYWHERE ON EARTH</p>
            <h3 className="slip-heading" style={{ margin: '0.2rem 0' }}>
              Pin Any Custom Google Earth, Street View, or City Video Link
            </h3>
            <p className="micro-caption" style={{ margin: 0 }}>
              Found a specific street, café, neighborhood, or beach? Paste it here so both of you can jump straight in.
            </p>
          </div>

          {serverState.travel?.customDestinationUrl && (
            <a
              href={serverState.travel.customDestinationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="brass-action-btn"
            >
              Open Pinned Spot: {serverState.travel.customDestinationName || 'Secret Destination'} &nearr;
            </a>
          )}
        </div>

        <form onSubmit={handleSaveCustomFlight} className="custom-flight-form">
          <input
            type="text"
            className="tool-input"
            value={customName}
            onChange={(e) => setCustomName(e.target.value)}
            placeholder="Place name (e.g. Lake Como Villa / Kyoto Tea Street)"
          />
          <input
            type="text"
            className="tool-input"
            value={customUrl}
            onChange={(e) => setCustomUrl(e.target.value)}
            placeholder="Paste Google Maps, Google Earth, or YouTube URL..."
          />
          <button type="submit" className="ink-outline-btn">
            Pin Custom Flight
          </button>
        </form>
      </section>
    </div>
  );
}
