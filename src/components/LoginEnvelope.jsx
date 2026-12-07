import React, { useState } from 'react';
import { useDate } from '../context/DateContext';

export default function LoginEnvelope() {
  const { login } = useDate();
  const [person, setPerson] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (!person) {
      setError('Choose whether you are Glo or Chris above first.');
      return;
    }
    setSubmitting(true);
    try {
      await login({ person, username, password });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="stage stage--center">
      <article className="invitation-sheet">
        <div className="invitation-inner-border">
          <header className="invitation-header">
            <p className="eyebrow-stamp">PRIVATE EVENING HOUSE &middot; 7:00 PM TO 11:00 PM</p>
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
            <h1 className="display-title">Our 7 PM Date Night</h1>
            <p className="handwritten-tagline">&ldquo;Same screen, different place, but one heart.&rdquo;</p>
            <p className="addressed-to">
              An evening across sixteen chapters &amp; twelve world cities for <strong>Glo</strong> &amp; <strong>Chris</strong>
            </p>
          </header>

          <form onSubmit={handleSubmit} className="invitation-form" autoComplete="off">
            <fieldset className="seat-picker">
              <legend className="field-label">Who is opening this invitation?</legend>
              <div className="seat-options">
                <label className="seat-card">
                  <input
                    type="radio"
                    name="person"
                    value="glo"
                    checked={person === 'glo'}
                    onChange={() => setPerson('glo')}
                  />
                  <span className="seat-card__paper">
                    <span className="seat-card__initial">G</span>
                    <span className="seat-card__name">I&rsquo;m Glo</span>
                    <span className="seat-card__note">Her side of the screen</span>
                  </span>
                </label>

                <label className="seat-card">
                  <input
                    type="radio"
                    name="person"
                    value="chris"
                    checked={person === 'chris'}
                    onChange={() => setPerson('chris')}
                  />
                  <span className="seat-card__paper">
                    <span className="seat-card__initial">C</span>
                    <span className="seat-card__name">I&rsquo;m Chris</span>
                    <span className="seat-card__note">His side of the screen</span>
                  </span>
                </label>
              </div>
            </fieldset>

            <div className="credentials-row">
              <div className="ink-field">
                <label htmlFor="login-username" className="field-label">
                  Shared Name
                </label>
                <input
                  id="login-username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter shared username"
                  required
                />
              </div>

              <div className="ink-field">
                <label htmlFor="login-password" className="field-label">
                  Shared Secret
                </label>
                <input
                  id="login-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter shared password"
                  required
                />
              </div>
            </div>

            {error && (
              <p className="ink-error" role="alert">
                {error}
              </p>
            )}

            <div className="seal-action">
              <button type="submit" className="wax-seal-btn" disabled={submitting}>
                <span className="wax-seal-emblem" aria-hidden="true">
                  G&amp;C
                </span>
                <span className="wax-seal-text">
                  {submitting ? 'Unsealing...' : 'Unseal Our Invitation'}
                </span>
              </button>
              <p className="small-italic-note">
                Both of you sign in with the same shared details from your own devices to light your candles and start the date together.
              </p>
            </div>
          </form>
        </div>
      </article>
    </main>
  );
}
