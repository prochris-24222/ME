import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDate } from '../context/DateContext';

export default function EventToolSlip({ item, onDownloadKeepsake }) {
  const {
    myPerson,
    meName,
    partnerKey,
    partnerName,
    serverState,
    cinemaCountdownText,
    sendAction
  } = useDate();

  const [localPrompt, setLocalPrompt] = useState('');
  const [blindfoldInk, setBlindfoldInk] = useState(false);

  // Controlled local drafts synced smoothly without cursor jump
  const [puWorld, setPuWorld] = useState('');
  const [puStory, setPuStory] = useState('');
  const [words, setWords] = useState(['', '', '']);
  const [caseHint, setCaseHint] = useState('');
  const [cinemaDraft, setCinemaDraft] = useState({ movieTitle: '', platform: '', favoriteScene: '' });
  const [myLetters, setMyLetters] = useState(['', '', '']);
  const [assignedMissions, setAssignedMissions] = useState(['', '', '']);
  const [dream, setDream] = useState({ destination: '', home: '', food: '', traditions: '' });
  const [songDraft, setSongDraft] = useState({ song: '', reason: '' });
  const [finalDraft, setFinalDraft] = useState({ favorite: '', compliment: '' });

  const canvasRef = useRef(null);
  const drawingRef = useRef(false);
  const debounceTimers = useRef({});

  function scheduleSync(key, fn, delay = 450) {
    clearTimeout(debounceTimers.current[key]);
    debounceTimers.current[key] = setTimeout(fn, delay);
  }

  // Hydrate drafts from serverState when unfocused
  useEffect(() => {
    if (!serverState) return;
    setPuWorld((prev) => (document.activeElement?.dataset?.syncKey === 'puWorld' ? prev : serverState.parallelUniverse.eraOrWorld || ''));
    setPuStory((prev) => (document.activeElement?.dataset?.syncKey === 'puStory' ? prev : serverState.parallelUniverse.howWeMet || ''));

    const serverWords = myPerson === 'glo' ? serverState.plotTwist.fromGlo : serverState.plotTwist.fromChris;
    setWords((prev) =>
      document.activeElement?.dataset?.syncGroup === 'plotWords' ? prev : [...(serverWords || ['', '', ''])]
    );

    setCaseHint((prev) =>
      document.activeElement?.dataset?.syncKey === 'caseHint' ? prev : serverState.detective.mysteryHint || ''
    );

    setCinemaDraft((prev) =>
      document.activeElement?.dataset?.syncGroup === 'cinema'
        ? prev
        : {
            movieTitle: serverState.cinema.movieTitle || '',
            platform: serverState.cinema.platform || '',
            favoriteScene: serverState.cinema.favoriteScene || ''
          }
    );

    const serverLetters = serverState.unsentLetters[myPerson] || ['', '', ''];
    setMyLetters((prev) =>
      document.activeElement?.dataset?.syncGroup === 'letters' ? prev : [...serverLetters]
    );

    const serverMissions = myPerson === 'glo' ? serverState.missions.forChris : serverState.missions.forGlo;
    setAssignedMissions((prev) =>
      document.activeElement?.dataset?.syncGroup === 'missions' ? prev : [...(serverMissions || ['', '', ''])]
    );

    setDream((prev) =>
      document.activeElement?.dataset?.syncGroup === 'dream' ? prev : { ...serverState.dreamLife }
    );

    setSongDraft((prev) =>
      document.activeElement?.dataset?.syncGroup === 'song'
        ? prev
        : myPerson === 'glo'
        ? { song: serverState.soundtrack.gloSong || '', reason: serverState.soundtrack.gloReason || '' }
        : { song: serverState.soundtrack.chrisSong || '', reason: serverState.soundtrack.chrisReason || '' }
    );

    setFinalDraft((prev) =>
      document.activeElement?.dataset?.syncGroup === 'final'
        ? prev
        : myPerson === 'glo'
        ? { favorite: serverState.finalChapter.gloFavorite || '', compliment: serverState.finalChapter.gloCompliment || '' }
        : { favorite: serverState.finalChapter.chrisFavorite || '', compliment: serverState.finalChapter.chrisCompliment || '' }
    );
  }, [serverState, myPerson]);

  function drawRandomPrompt(list) {
    if (!list || !list.length) return;
    const choice = list[Math.floor(Math.random() * list.length)];
    setLocalPrompt(choice);
  }

  // Canvas drawing handlers for Blind Artist
  function getCanvasCoords(ev) {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const cx = ev.touches ? ev.touches[0].clientX : ev.clientX;
    const cy = ev.touches ? ev.touches[0].clientY : ev.clientY;
    return {
      x: ((cx - rect.left) / rect.width) * canvas.width,
      y: ((cy - rect.top) / rect.height) * canvas.height
    };
  }

  function startDraw(ev) {
    const canvas = canvasRef.current;
    if (!canvas) return;
    drawingRef.current = true;
    const ctx = canvas.getContext('2d');
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 2.4;
    ctx.strokeStyle = '#6b1b29';
    const p = getCanvasCoords(ev);
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
  }

  function moveDraw(ev) {
    if (!drawingRef.current || !canvasRef.current) return;
    const ctx = canvasRef.current.getContext('2d');
    const p = getCanvasCoords(ev);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
  }

  function endDraw() {
    if (!drawingRef.current || !canvasRef.current) return;
    drawingRef.current = false;
    const dataUrl = canvasRef.current.toDataURL('image/webp', 0.65);
    sendAction('UPDATE_SKETCH', { dataUrl });
  }

  if (!serverState) return null;

  switch (item.toolType) {
    case 'whisper':
      return (
        <div className="companion-slip">
          <p className="companion-slip__title">First-Impression Card</p>
          <div className="prompt-card-draw">
            <span className="micro-caption">
              Knock or wave on camera before introducing your playful alter-ego as if meeting for the very first time.
            </span>
            <button
              type="button"
              className="brass-action-btn"
              onClick={() =>
                sendAction('SEND_WHISPER', {
                  message: 'just stepped in and thinks you look wonderful tonight.'
                })
              }
            >
              Send &ldquo;You look wonderful&rdquo; note
            </button>
          </div>
        </div>
      );

    case 'timer':
      return (
        <div className="companion-slip">
          <p className="companion-slip__title">Storyteller&rsquo;s Pocket Watch</p>
          <div className="prompt-card-draw">
            <span className="micro-caption">
              Hold your three mystery objects up to Google Meet, then start the synced timer while spinning your story.
            </span>
            <button
              type="button"
              className="ink-outline-btn"
              onClick={() =>
                sendAction('START_TIMER', {
                  seconds: item.timerDefault || 90,
                  label: item.event
                })
              }
            >
              Start {item.timerDefault || 90}s Synced Watch
            </button>
          </div>
        </div>
      );

    case 'parallelUniverse':
      return (
        <div className="companion-slip">
          <div className="prompt-card-draw" style={{ marginBottom: '0.5rem' }}>
            <p className="companion-slip__title" style={{ margin: 0 }}>
              Our Alternate-World Postcard
            </p>
            <Link to="/cities" className="text-ink-link">
              Or pick a real city from Virtual Cities &rarr;
            </Link>
          </div>
          <div className="prompt-card-draw">
            <input
              type="text"
              data-sync-key="puWorld"
              className="tool-input"
              value={puWorld}
              onChange={(e) => {
                const v = e.target.value;
                setPuWorld(v);
                scheduleSync('pu', () => sendAction('UPDATE_PARALLEL_UNIVERSE', { eraOrWorld: v }));
              }}
              placeholder="Where & when did we meet? (e.g. 1920s Paris bookshop in the rain)"
            />
            <button
              type="button"
              className="ink-outline-btn"
              onClick={() => drawRandomPrompt(item.prompts)}
            >
              Inspire a Setting
            </button>
          </div>
          {localPrompt && <p className="prompt-quote">&ldquo;{localPrompt}&rdquo;</p>}
          <textarea
            data-sync-key="puStory"
            className="tool-textarea"
            style={{ marginTop: '0.6rem' }}
            value={puStory}
            onChange={(e) => {
              const v = e.target.value;
              setPuStory(v);
              scheduleSync('puStory', () => sendAction('UPDATE_PARALLEL_UNIVERSE', { howWeMet: v }));
            }}
            placeholder="Jot down how we met and fell for each other in that world..."
          />
        </div>
      );

    case 'scoreboard':
      return (
        <div className="companion-slip">
          <p className="companion-slip__title">Imaginary Points Tally</p>
          <div className="prompt-card-draw">
            <div className="inline-points-strip">
              <span>
                <strong>Glo:</strong> {serverState.scores.glo || 0} pts{' '}
                <button
                  type="button"
                  className="micro-watch-btn"
                  onClick={() => sendAction('ADJUST_SCORE', { who: 'glo', delta: 1 })}
                >
                  +1 Glo
                </button>
              </span>
              <span className="score-divider">&middot;</span>
              <span>
                <strong>Chris:</strong> {serverState.scores.chris || 0} pts{' '}
                <button
                  type="button"
                  className="micro-watch-btn"
                  onClick={() => sendAction('ADJUST_SCORE', { who: 'chris', delta: 1 })}
                >
                  +1 Chris
                </button>
              </span>
            </div>
            {item.prompts && (
              <button
                type="button"
                className="ink-outline-btn"
                onClick={() => drawRandomPrompt(item.prompts)}
              >
                Draw Playful Question / Challenge
              </button>
            )}
          </div>
          {localPrompt && <p className="prompt-quote">&ldquo;{localPrompt}&rdquo;</p>}
        </div>
      );

    case 'plotTwist': {
      const partnerWords =
        myPerson === 'glo' ? serverState.plotTwist.fromChris : serverState.plotTwist.fromGlo;
      const partnerSent =
        myPerson === 'glo' ? serverState.plotTwist.fromChrisSent : serverState.plotTwist.fromGloSent;

      return (
        <div className="companion-slip">
          <p className="companion-slip__title">Secret 3-Word Slip &amp; 60-Second Story Clock</p>
          <p className="micro-caption" style={{ marginTop: 0, marginBottom: '0.65rem' }}>
            Example words: <strong>{item.example_words.join(' · ')}</strong>. Choose 3 unrelated words for{' '}
            {partnerName}, then slide them across!
          </p>
          <div className="three-words-grid">
            {[0, 1, 2].map((i) => (
              <input
                key={i}
                type="text"
                data-sync-group="plotWords"
                className="tool-input"
                value={words[i] || ''}
                onChange={(e) => {
                  const next = [...words];
                  next[i] = e.target.value;
                  setWords(next);
                }}
                placeholder={`Secret word ${i + 1}`}
              />
            ))}
          </div>
          <div className="prompt-card-draw">
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="brass-action-btn"
                onClick={() => sendAction('SAVE_PLOT_WORDS', { words, send: true })}
              >
                Slide 3 Words to {partnerName}&rsquo;s Screen
              </button>
              <button
                type="button"
                className="ink-outline-btn"
                onClick={() => sendAction('SAVE_PLOT_WORDS', { words, send: false })}
              >
                Hide Slip
              </button>
            </div>
            <button
              type="button"
              className="crimson-ribbon-btn"
              onClick={() =>
                sendAction('START_TIMER', { seconds: 60, label: '3-Word Plot Twist (60s)' })
              }
            >
              Start 60s Clock
            </button>
          </div>

          <div className="partner-words-box">
            <span className="eyebrow-stamp">Three words slid to you by {partnerName}:</span>
            <div className="word-chip-row">
              {partnerSent && partnerWords.some(Boolean) ? (
                partnerWords
                  .filter(Boolean)
                  .map((w, idx) => (
                    <span key={idx} className="word-chip">
                      {w}
                    </span>
                  ))
              ) : (
                <span className="micro-caption">
                  Waiting for {partnerName} to choose three words and slide them across…
                </span>
              )}
            </div>
          </div>
        </div>
      );
    }

    case 'sketchpad': {
      const partnerSketch =
        myPerson === 'glo'
          ? serverState.sketchpad.chrisStrokeData
          : serverState.sketchpad.gloStrokeData;
      const revealed = Boolean(serverState.sketchpad.revealed);

      return (
        <div className="companion-slip">
          <p className="companion-slip__title">Shared Blind Sketchpad (or draw on real paper!)</p>
          <div className="prompt-card-draw" style={{ marginBottom: '0.55rem' }}>
            <label style={{ fontSize: '0.88rem', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={blindfoldInk}
                onChange={(e) => setBlindfoldInk(e.target.checked)}
              />{' '}
              True Blindfold Mode (hide your strokes until reveal)
            </label>
            <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="brass-action-btn"
                onClick={() => sendAction('UPDATE_SKETCH', { revealed: !revealed })}
              >
                {revealed ? 'Hide Curtain Again' : 'Reveal Drawings Together'}
              </button>
              <button
                type="button"
                className="ink-outline-btn"
                onClick={() => {
                  if (canvasRef.current) {
                    canvasRef.current.getContext('2d').clearRect(0, 0, 300, 200);
                  }
                  sendAction('UPDATE_SKETCH', { clearAll: true });
                }}
              >
                Fresh Paper
              </button>
            </div>
          </div>

          <div className="sketchpad-grid">
            <div className="canvas-frame">
              <span className="eyebrow-stamp">{meName}&rsquo;s Paper</span>
              <br />
              <canvas
                ref={canvasRef}
                width={300}
                height={200}
                className="blind-canvas"
                style={{ opacity: blindfoldInk && !revealed ? 0.04 : 1 }}
                onMouseDown={startDraw}
                onMouseMove={moveDraw}
                onMouseUp={endDraw}
                onMouseLeave={endDraw}
                onTouchStart={startDraw}
                onTouchMove={moveDraw}
                onTouchEnd={endDraw}
              />
            </div>

            <div className="canvas-frame">
              <span className="eyebrow-stamp">{partnerName}&rsquo;s Paper</span>
              {revealed && partnerSketch ? (
                <img src={partnerSketch} alt={`${partnerName}'s sketch`} className="blind-canvas" />
              ) : (
                <div className="blind-curtain">
                  {partnerSketch
                    ? `${partnerName} finished sketching! Tap "Reveal Drawings Together" when ready.`
                    : `Waiting for ${partnerName} to sketch…`}
                </div>
              )}
            </div>
          </div>
        </div>
      );
    }

    case 'detective':
      return (
        <div className="companion-slip">
          <p className="companion-slip__title">Five Yes-or-No Clues Ledger</p>
          <input
            type="text"
            data-sync-key="caseHint"
            className="tool-input"
            value={caseHint}
            onChange={(e) => {
              const v = e.target.value;
              setCaseHint(v);
              scheduleSync('detective', () =>
                sendAction('TOGGLE_DETECTIVE_CLUE', { mysteryHint: v })
              );
            }}
            placeholder="Name tonight's mystery (e.g. The Case of the Missing Dessert)..."
          />
          <div className="prompt-card-draw" style={{ marginTop: '0.65rem' }}>
            <div>
              <span className="eyebrow-stamp">TAP EACH YES/NO QUESTION USED (5 MAX):</span>
              <div className="clue-seals-row">
                {[0, 1, 2, 3, 4].map((n) => (
                  <button
                    key={n}
                    type="button"
                    className={`clue-seal-btn ${
                      serverState.detective.questionsAsked[n] ? 'is-used' : ''
                    }`}
                    onClick={() => sendAction('TOGGLE_DETECTIVE_CLUE', { index: n })}
                  >
                    {n + 1}
                  </button>
                ))}
              </div>
            </div>
            <button
              type="button"
              className="ink-outline-btn"
              onClick={() => sendAction('TOGGLE_DETECTIVE_CLUE', { reset: true })}
            >
              Swap Roles (Reset 5)
            </button>
          </div>
        </div>
      );

    case 'charades':
      return (
        <div className="companion-slip">
          <p className="companion-slip__title">Silent Cinema Prompt Hat</p>
          <div className="prompt-card-draw">
            <button
              type="button"
              className="ink-outline-btn"
              onClick={() => drawRandomPrompt(item.prompts)}
            >
              Pull a Secret Acting Prompt (Only Shown to You)
            </button>
            <button
              type="button"
              className="ink-outline-btn"
              onClick={() =>
                sendAction('START_TIMER', { seconds: 60, label: "Act It, Don't Say It" })
              }
            >
              Start 60s Watch
            </button>
          </div>
          {localPrompt && <p className="prompt-quote">Secret prompt: &ldquo;{localPrompt}&rdquo;</p>}
        </div>
      );

    case 'cinema': {
      const myStars = serverState.cinema.ratings[myPerson] || 0;
      const otherStars = serverState.cinema.ratings[partnerKey] || 0;

      return (
        <div className="companion-slip">
          <p className="companion-slip__title">Synchronized Cinema Ticket Stub</p>
          <p className="micro-caption" style={{ marginTop: 0 }}>
            Platforms: {item.platforms.join(' · ')}
          </p>
          <div className="slip-two-col">
            <input
              type="text"
              data-sync-group="cinema"
              className="tool-input"
              value={cinemaDraft.movieTitle}
              onChange={(e) => {
                const v = e.target.value;
                setCinemaDraft((d) => ({ ...d, movieTitle: v }));
                scheduleSync('cinTitle', () => sendAction('UPDATE_CINEMA', { movieTitle: v }));
              }}
              placeholder="Tonight's chosen film..."
            />
            <input
              type="text"
              data-sync-group="cinema"
              className="tool-input"
              value={cinemaDraft.platform}
              onChange={(e) => {
                const v = e.target.value;
                setCinemaDraft((d) => ({ ...d, platform: v }));
                scheduleSync('cinPlat', () => sendAction('UPDATE_CINEMA', { platform: v }));
              }}
              placeholder="Streaming service / YouTube link..."
            />
          </div>

          <div className="prompt-card-draw" style={{ marginTop: '0.75rem' }}>
            <button
              type="button"
              className="crimson-ribbon-btn"
              onClick={() => sendAction('UPDATE_CINEMA', { triggerSyncPlay: true })}
            >
              Start 5-Second &ldquo;Press Play Together&rdquo; Clapper
            </button>

            <div>
              <span className="eyebrow-stamp">YOUR RATING: </span>
              <span className="star-rating-row">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button
                    key={s}
                    type="button"
                    className={`star-btn ${s <= myStars ? 'is-lit' : ''}`}
                    onClick={() => sendAction('UPDATE_CINEMA', { rating: s })}
                  >
                    &#9733;
                  </button>
                ))}
              </span>
              {otherStars > 0 && (
                <span className="micro-caption" style={{ marginLeft: '0.4rem' }}>
                  ({partnerName}: {otherStars}/5 ★)
                </span>
              )}
            </div>
          </div>

          {cinemaCountdownText && (
            <div className="cinema-sync-banner">{cinemaCountdownText}</div>
          )}

          <input
            type="text"
            data-sync-group="cinema"
            className="tool-input"
            style={{ marginTop: '0.65rem' }}
            value={cinemaDraft.favoriteScene}
            onChange={(e) => {
              const v = e.target.value;
              setCinemaDraft((d) => ({ ...d, favoriteScene: v }));
              scheduleSync('cinFav', () => sendAction('UPDATE_CINEMA', { favoriteScene: v }));
            }}
            placeholder="Favourite scene or line we both loved..."
          />
        </div>
      );
    }

    case 'unsentLetters': {
      const otherLetters = serverState.unsentLetters[partnerKey] || ['', '', ''];
      return (
        <div className="companion-slip">
          <p className="companion-slip__title">Stationery for Three Unsent Thoughts</p>
          <div className="slip-two-col">
            <div>
              <span className="eyebrow-stamp">{meName}&rsquo;s Three Thoughts</span>
              {[0, 1, 2].map((i) => (
                <input
                  key={i}
                  type="text"
                  data-sync-group="letters"
                  className="tool-input"
                  style={i > 0 ? { marginTop: '0.4rem' } : undefined}
                  value={myLetters[i] || ''}
                  onChange={(e) => {
                    const next = [...myLetters];
                    next[i] = e.target.value;
                    setMyLetters(next);
                    scheduleSync('letters', () =>
                      sendAction('UPDATE_UNSENT_LETTERS', { items: next })
                    );
                  }}
                  placeholder={`${i + 1}. Something I have wanted to tell you...`}
                />
              ))}
            </div>
            <div>
              <span className="eyebrow-stamp">{partnerName}&rsquo;s Stationery</span>
              <div className="partner-words-box" style={{ marginTop: '0.25rem' }}>
                {otherLetters.some(Boolean) ? (
                  otherLetters.map((line, i) =>
                    line ? (
                      <p key={i} style={{ margin: '0.25rem 0' }}>
                        <strong>{i + 1}.</strong> {line}
                      </p>
                    ) : null
                  )
                ) : (
                  <span className="micro-caption">
                    {partnerName}&rsquo;s stationery is quiet (or shared aloud on Google Meet).
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 'mindGames': {
      const activeGame = serverState.mindGames.activeGame || '20 Questions';
      return (
        <div className="companion-slip">
          <p className="companion-slip__title">Late-Night Parlour Trio</p>
          <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
            {item.games.map((g) => (
              <button
                key={g}
                type="button"
                className={g === activeGame ? 'brass-action-btn' : 'ink-outline-btn'}
                onClick={() => sendAction('UPDATE_MIND_GAMES', { activeGame: g })}
              >
                {g}
              </button>
            ))}
          </div>

          <div className="prompt-card-draw">
            <div>
              <strong>20 Questions Counter: </strong>
              <span style={{ fontFamily: 'var(--font-stamp)', color: 'var(--wine-deep)', fontWeight: 700 }}>
                {serverState.mindGames.twentyQuestionsUsed} / 20
              </span>{' '}
              <button
                type="button"
                className="micro-watch-btn"
                onClick={() => sendAction('UPDATE_MIND_GAMES', { delta: 1 })}
              >
                +1 Asked
              </button>{' '}
              <button
                type="button"
                className="micro-watch-btn"
                onClick={() => sendAction('UPDATE_MIND_GAMES', { reset: true })}
              >
                Reset
              </button>
            </div>

            <button
              type="button"
              className="brass-action-btn"
              onClick={() => drawRandomPrompt(item.promptsByGame?.[activeGame])}
            >
              Draw {activeGame} Spark
            </button>
          </div>
          {localPrompt && <p className="prompt-quote">&ldquo;{localPrompt}&rdquo;</p>}
        </div>
      );
    }

    case 'missions': {
      const assignedToMe =
        myPerson === 'glo' ? serverState.missions.forGlo : serverState.missions.forChris;
      const myDoneArr =
        myPerson === 'glo' ? serverState.missions.gloDone : serverState.missions.chrisDone;

      return (
        <div className="companion-slip">
          <p className="companion-slip__title">Three Silly Missions Dispatch</p>
          <div className="slip-two-col">
            <div>
              <span className="eyebrow-stamp">Assign 3 Missions to {partnerName}</span>
              {[0, 1, 2].map((i) => (
                <input
                  key={i}
                  type="text"
                  data-sync-group="missions"
                  className="tool-input"
                  style={i > 0 ? { marginTop: '0.4rem' } : undefined}
                  value={assignedMissions[i] || ''}
                  onChange={(e) => {
                    const next = [...assignedMissions];
                    next[i] = e.target.value;
                    setAssignedMissions(next);
                    scheduleSync('missions', () =>
                      sendAction('UPDATE_MISSIONS', { missions: next })
                    );
                  }}
                  placeholder={`Mission ${i + 1} (e.g. Find something blue)`}
                />
              ))}
            </div>
            <div>
              <span className="eyebrow-stamp">Missions {partnerName} Gave You</span>
              <ul className="ink-checklist" style={{ marginTop: '0.25rem' }}>
                {assignedToMe.some(Boolean) ? (
                  assignedToMe.map((m, i) =>
                    m ? (
                      <li key={i}>
                        <label>
                          <input
                            type="checkbox"
                            checked={Boolean(myDoneArr[i])}
                            onChange={() =>
                              sendAction('UPDATE_MISSIONS', {
                                forWho: myPerson,
                                toggleIndex: i
                              })
                            }
                          />
                          <span className={myDoneArr[i] ? 'is-checked' : ''}>{m}</span>
                        </label>
                      </li>
                    ) : null
                  )
                ) : (
                  <li style={{ border: 'none' }}>
                    <span className="micro-caption">
                      Waiting for {partnerName} to send your three missions…
                    </span>
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>
      );
    }

    case 'dreamLife':
      return (
        <div className="companion-slip">
          <div className="prompt-card-draw" style={{ marginBottom: '0.5rem' }}>
            <p className="companion-slip__title" style={{ margin: 0 }}>
              Our Imaginary Perfect Weekend Blueprint
            </p>
            <Link to="/cities" className="text-ink-link">
              Scout our dream city together in Virtual Cities &rarr;
            </Link>
          </div>
          <div className="slip-two-col">
            {[
              ['destination', 'Dream destination...'],
              ['home', 'Our home, villa or apartment...'],
              ['food', 'What we are cooking or eating...'],
              ['traditions', 'Our little weekend ritual...']
            ].map(([field, ph]) => (
              <input
                key={field}
                type="text"
                data-sync-group="dream"
                className="tool-input"
                value={dream[field] || ''}
                onChange={(e) => {
                  const v = e.target.value;
                  setDream((d) => ({ ...d, [field]: v }));
                  scheduleSync(`dream-${field}`, () =>
                    sendAction('UPDATE_DREAM_LIFE', { [field]: v })
                  );
                }}
                placeholder={ph}
              />
            ))}
          </div>
        </div>
      );

    case 'soundtrack': {
      const pSong =
        myPerson === 'glo' ? serverState.soundtrack.chrisSong : serverState.soundtrack.gloSong;
      const pReason =
        myPerson === 'glo' ? serverState.soundtrack.chrisReason : serverState.soundtrack.gloReason;

      return (
        <div className="companion-slip">
          <p className="companion-slip__title">Liner Notes: Songs That Remind Us of Each Other</p>
          <div className="slip-two-col">
            <div>
              <span className="eyebrow-stamp">
                {meName}&rsquo;s Song for {partnerName}
              </span>
              <input
                type="text"
                data-sync-group="song"
                className="tool-input"
                value={songDraft.song}
                onChange={(e) => {
                  const v = e.target.value;
                  setSongDraft((d) => ({ ...d, song: v }));
                  scheduleSync('songTitle', () => sendAction('UPDATE_SOUNDTRACK', { song: v }));
                }}
                placeholder="Song title & artist..."
              />
              <textarea
                data-sync-group="song"
                className="tool-textarea"
                style={{ marginTop: '0.45rem' }}
                value={songDraft.reason}
                onChange={(e) => {
                  const v = e.target.value;
                  setSongDraft((d) => ({ ...d, reason: v }));
                  scheduleSync('songReason', () => sendAction('UPDATE_SOUNDTRACK', { reason: v }));
                }}
                placeholder="Why this song reminds me of you..."
              />
            </div>

            <div>
              <span className="eyebrow-stamp">
                {partnerName}&rsquo;s Song for {meName}
              </span>
              <div className="partner-words-box" style={{ marginTop: '0.25rem' }}>
                {pSong || pReason ? (
                  <>
                    <p style={{ margin: '0 0 0.25rem' }}>
                      <strong>{pSong || 'Untitled Dedication'}</strong>
                    </p>
                    <p style={{ margin: 0, fontStyle: 'italic' }}>{pReason}</p>
                  </>
                ) : (
                  <span className="micro-caption">
                    Waiting for {partnerName}&rsquo;s dedication…
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 'finalChapter': {
      const pFav =
        myPerson === 'glo'
          ? serverState.finalChapter.chrisFavorite
          : serverState.finalChapter.gloFavorite;
      const pComp =
        myPerson === 'glo'
          ? serverState.finalChapter.chrisCompliment
          : serverState.finalChapter.gloCompliment;

      return (
        <div className="companion-slip">
          <p className="companion-slip__title">Goodnight Keepsake &amp; Favourite Memory</p>
          <div className="slip-two-col">
            <div>
              <span className="eyebrow-stamp">{meName}&rsquo;s Closing Note</span>
              <input
                type="text"
                data-sync-group="final"
                className="tool-input"
                value={finalDraft.favorite}
                onChange={(e) => {
                  const v = e.target.value;
                  setFinalDraft((d) => ({ ...d, favorite: v }));
                  scheduleSync('finFav', () =>
                    sendAction('UPDATE_FINAL_CHAPTER', { favorite: v })
                  );
                }}
                placeholder="My favourite moment of tonight's date..."
              />
              <textarea
                data-sync-group="final"
                className="tool-textarea"
                style={{ marginTop: '0.45rem' }}
                value={finalDraft.compliment}
                onChange={(e) => {
                  const v = e.target.value;
                  setFinalDraft((d) => ({ ...d, compliment: v }));
                  scheduleSync('finComp', () =>
                    sendAction('UPDATE_FINAL_CHAPTER', { compliment: v })
                  );
                }}
                placeholder="A thoughtful compliment for you..."
              />
            </div>

            <div>
              <span className="eyebrow-stamp">From {partnerName}</span>
              <div className="partner-words-box" style={{ marginTop: '0.25rem' }}>
                {pFav || pComp ? (
                  <>
                    <p style={{ margin: '0 0 0.25rem' }}>
                      <strong>Favourite moment:</strong> {pFav}
                    </p>
                    <p style={{ margin: 0, fontStyle: 'italic' }}>&ldquo;{pComp}&rdquo;</p>
                  </>
                ) : (
                  <span className="micro-caption">
                    {partnerName}&rsquo;s closing note will appear here…
                  </span>
                )}
              </div>
            </div>
          </div>

          {onDownloadKeepsake && (
            <div style={{ marginTop: '0.9rem', textAlign: 'right' }}>
              <button
                type="button"
                className="crimson-ribbon-btn"
                onClick={onDownloadKeepsake}
              >
                Save Tonight&rsquo;s Memory Book (.txt)
              </button>
            </div>
          )}
        </div>
      );
    }

    default:
      return null;
  }
}
