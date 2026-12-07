# Glo & Chris — Our 7 PM Date Night & Virtual World Tour

*"Same screen, different place, but one heart."*

A romantic, editorial multi-page **React + Vite + Express** web application built for **Glo & Chris**'s 7:00 PM – 11:00 PM Google Meet date night.

## Shared Login Details
- **Choose Seat**: **I'm Glo** or **I'm Chris**
- **Shared Username**: `Ayla`
- **Shared Password**: `Leizer`

Both of you sign in from your own devices with `Ayla` / `Leizer`. When both candles light up in the Waiting Parlour, press **Begin Our 7 PM Date Together** to enter the site simultaneously.

## Pages Inside
- **`/` — Evening Overview**: Live synced spotlight on your current event, pinned virtual city, and four room portals.
- **`/events` & `/events/:slug` — Tonight's 16 Events & Dedicated Stage Pages**: Filter across Acts I–IV or open any event in its own full-page interactive stage (3-Word Plot Twist slip & 60s timer, shared Blind Artist sketchpad, synchronized 5s Cinema play clapper, 5-clue Detective seals, Unsent Letters, Silly Missions, Dream Life, and Secret Soundtrack).
- **`/cities` — Virtual World Tour**: Explore 12 iconic cities together (**Paris, Tokyo, Venice, New York City, Santorini, Kyoto, Rome, Barcelona, Istanbul, Rio de Janeiro, Prague, and Cape Town**) with direct **Google Earth 3D Flyovers**, **Street View Strolls**, **4K Night Walks**, **Live City Radio / 360° Views**, synced **Fly Us Both Here** pinning, passport stamps, and global portals (*Drive & Listen*, *WindowSwap*, *Radio Garden*, *AirPano*).
- **`/arcade` — Bonus Parlour Lounge**: All 8 bonus games, live random card dealer, imaginary points scoreboard, and custom pocket-watch timers.
- **`/keepsake` — Memory Book & Surprise Poster**: Synced 9-item Before-7-PM checklist, live summary of your memories & passport stamps, `.txt` Keepsake export, and printable Surprise Evening Poster.

## Running & Deploying
```bash
npm install
npm run build
npm start
```
Open `http://localhost:3000`.

- **Share across two locations temporarily**: Run `cloudflared tunnel --url http://localhost:3000` or `npx localtunnel --port 3000` while `npm start` is active.
- **Deploy to Render / Railway**: Build command `npm install && npm run build`, start command `npm start`.
