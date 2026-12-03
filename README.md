# Love Letter — interactive experience

A polished, mobile-first, offline-capable love-letter experience. This repository is being repurposed from the retired Doctor- prototype; its previous history remains recoverable.

## Principles
- Emotionally sincere, intimate, and elegant—not a generic greeting-card template.
- Mobile-first, touch-friendly, accessible, and respectful of reduced motion.
- Lightweight, self-contained final export; no remote fonts, trackers, or required network requests.
- Motion earns its place: tactile envelope opening, carefully paced reveal, subtle ambient details, optional sound only after user gesture.
- No fabricated memories or personal facts. The recipient's details and letter copy must be supplied/approved.

## Development
Vanilla HTML/CSS/JavaScript, no framework required for the first prototype.

- `npm run dev` — local preview
- `npm run build` — production build
- `npm run preview` — preview build

## Project map
- `index.html` — app shell
- `src/main.js` — interaction and experience state
- `src/styles.css` — design system and responsive motion
- `docs/CREATIVE_BRIEF.md` — experience direction and content rules
- `docs/ROADMAP.md` — staged delivery and QA

The eventual distributable should be a single offline HTML file. Verify that export independently before calling it complete.
