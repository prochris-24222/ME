import { DATE_PLAN } from '../data/datePlan';
import { WORLD_CITIES } from '../data/worldCities';

export function downloadKeepsakeBook(serverState) {
  if (!serverState) return;

  const stampedNames = (serverState.travel?.stampedCities || [])
    .map((id) => WORLD_CITIES.find((c) => c.id === id)?.name || id)
    .join(', ');

  const cityNotesLines = Object.entries(serverState.travel?.cityNotes || {})
    .filter(([, note]) => Boolean(note && note.trim()))
    .map(([id, note]) => {
      const city = WORLD_CITIES.find((c) => c.id === id);
      return `  • ${city ? city.name : id}: ${note}`;
    });

  const lines = [
    '============================================================',
    '               GLO & CHRIS — OUR 7 PM DATE NIGHT            ',
    '        "Same screen, different place, but one heart."      ',
    '============================================================',
    '',
    `Google Meet Room: ${serverState.meetLink || '(Spoken across the stars)'}`,
    `Imaginary Points: Glo ${serverState.scores.glo} pts  |  Chris ${serverState.scores.chris} pts`,
    `Chapters Savoured: ${serverState.completedEvents.length} of ${DATE_PLAN.schedule.length}`,
    '',
    '--- VIRTUAL CITIES WE WANDERED ---',
    `Passport Stamps: ${stampedNames || '—'}`,
    ...(cityNotesLines.length ? ['Travel Notes:', ...cityNotesLines] : []),
    '',
    '--- OUR PARALLEL UNIVERSE ---',
    `Where & When: ${serverState.parallelUniverse.eraOrWorld || '—'}`,
    `Our Story: ${serverState.parallelUniverse.howWeMet || '—'}`,
    '',
    '--- THE 3-WORD PLOT TWIST ---',
    `Glo's Words for Chris: ${serverState.plotTwist.fromGlo.filter(Boolean).join(', ') || '—'}`,
    `Chris's Words for Glo: ${serverState.plotTwist.fromChris.filter(Boolean).join(', ') || '—'}`,
    '',
    '--- CINEMA UNDER THE STARS ---',
    `Film: ${serverState.cinema.movieTitle || '—'} (${serverState.cinema.platform || 'Streaming'})`,
    `Ratings: Glo ${serverState.cinema.ratings.glo || '—'}/5 ★ | Chris ${serverState.cinema.ratings.chris || '—'}/5 ★`,
    `Favourite Scene: ${serverState.cinema.favoriteScene || '—'}`,
    '',
    '--- THE UNSENT LETTERS ---',
    `Glo: ${serverState.unsentLetters.glo.filter(Boolean).join(' / ') || '—'}`,
    `Chris: ${serverState.unsentLetters.chris.filter(Boolean).join(' / ') || '—'}`,
    '',
    '--- BUILD OUR DREAM LIFE ---',
    `Destination: ${serverState.dreamLife.destination || '—'}`,
    `Home: ${serverState.dreamLife.home || '—'}`,
    `Food: ${serverState.dreamLife.food || '—'}`,
    `Traditions: ${serverState.dreamLife.traditions || '—'}`,
    '',
    '--- SECRET SOUNDTRACK ---',
    `Glo's Song for Chris: ${serverState.soundtrack.gloSong || '—'} — ${serverState.soundtrack.gloReason || ''}`,
    `Chris's Song for Glo: ${serverState.soundtrack.chrisSong || '—'} — ${serverState.soundtrack.chrisReason || ''}`,
    '',
    '--- THE FINAL CHAPTER ---',
    `Glo's Favourite Moment: ${serverState.finalChapter.gloFavorite || '—'}`,
    `Glo's Compliment: ${serverState.finalChapter.gloCompliment || '—'}`,
    `Chris's Favourite Moment: ${serverState.finalChapter.chrisFavorite || '—'}`,
    `Chris's Compliment: ${serverState.finalChapter.chrisCompliment || '—'}`,
    '',
    '------------------------------------------------------------',
    '      "A little effort, a lot of memories. I love you."     ',
    '============================================================'
  ];

  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'Glo-and-Chris-7PM-Date-Night-Keepsake.txt';
  a.click();
  URL.revokeObjectURL(a.href);
}
