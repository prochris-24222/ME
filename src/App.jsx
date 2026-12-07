import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { useDate } from './context/DateContext';
import LoginEnvelope from './components/LoginEnvelope';
import WaitingLounge from './components/WaitingLounge';
import SiteHeader from './components/SiteHeader';
import HomePage from './pages/HomePage';
import EventsPage from './pages/EventsPage';
import CitiesPage from './pages/CitiesPage';
import ArcadePage from './pages/ArcadePage';
import KeepsakePage from './pages/KeepsakePage';
import { DATE_PLAN } from './data/datePlan';

export default function App() {
  const { token, myPerson, serverState, soloPreview, whisper, loadingSession } = useDate();

  return (
    <>
      <div className="tabletop-vignette" aria-hidden="true" />
      <div className="candle-glow candle-glow--left" aria-hidden="true" />
      <div className="candle-glow candle-glow--right" aria-hidden="true" />

      {whisper && (
        <div className="whisper-toast" role="status" aria-live="polite">
          {whisper}
        </div>
      )}

      {loadingSession ? (
        <main className="stage stage--center">
          <p style={{ color: '#edd0a3', fontFamily: 'var(--font-display)', fontSize: '1.35rem', fontStyle: 'italic' }}>
            Lighting the candles&hellip;
          </p>
        </main>
      ) : !token || !myPerson ? (
        <LoginEnvelope />
      ) : !serverState?.dateStarted && !soloPreview ? (
        <WaitingLounge />
      ) : (
        <div className="date-stage">
          <SiteHeader />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/events/:slug" element={<EventsPage />} />
            <Route path="/cities" element={<CitiesPage />} />
            <Route path="/arcade" element={<ArcadePage />} />
            <Route path="/keepsake" element={<KeepsakePage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>

          <footer className="evening-footer">
            <p className="footer-handwriting">&ldquo;{DATE_PLAN.footer}&rdquo;</p>
            <p className="footer-colophon">
              GLO &amp; CHRIS &middot; OUR 7 PM GOOGLE MEET DATE NIGHT &amp; VIRTUAL WORLD TOUR
            </p>
          </footer>
        </div>
      )}
    </>
  );
}
