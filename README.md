# ZYM — Train Hard. Live Strong.

A complete, production-quality frontend for **ZYM**, a premium gym & fitness
brand. Built as a single-page React application — no backend, database, or
auth server required.

## Features

- **Sticky, responsive navbar** — transparent over the hero, solid on scroll, active-section highlighting, animated mobile menu.
- **Full-screen hero** with animated stat counters and scroll indicator.
- **About** section with feature list and scroll-reveal animation.
- **Training Programs** with working category filters (`ALL / STRENGTH / CARDIO / WEIGHT LOSS / MUSCLE / FUNCTIONAL`).
- **Why Choose ZYM** feature grid.
- **Trainers** grid with a detail modal (bio, certifications, philosophy).
- **Membership plans** (Basic / Pro / Elite) with a highlighted "Most Popular" tier.
- **BMI Calculator** — fully client-side, with input validation and a visual range indicator.
- **Workout / Exercise Explorer** — live search + category filters + a details modal per exercise.
- **Statistics band** with scroll-triggered animated counters (`IntersectionObserver`).
- **Facilities gallery** and **Transformation gallery** (with category filters), both opening into a full **lightbox** with keyboard (arrow keys, `Esc`) and click-through navigation.
- **Testimonials carousel** — autoplay, pause-on-hover, dot navigation, prev/next.
- **FAQ accordion** — one item open at a time.
- **Contact form** — client-side validated, shows a success state, clearly a frontend demo (no data is sent anywhere).
- **Join Now / Get Started modal** — full membership sign-up form with validation, reachable from the navbar, hero, membership cards, and CTA band.
- **Scroll progress bar**, **back-to-top button**, and scroll-reveal animations throughout, all respecting `prefers-reduced-motion`.

## Tech stack

- React 19 + Vite
- Plain JavaScript (no TypeScript)
- React Icons for iconography
- Plain CSS with a small custom design-token system (no CSS framework)
- Unsplash-sourced imagery, centralized in `src/data/images.js`

No backend, database, or authentication of any kind is used.

## Folder structure

```
src/
├── components/        # All UI components (Navbar, Hero, About, Programs, ...)
├── data/               # Data-driven content (programs, trainers, exercises, testimonials, gallery, images)
├── hooks/              # useReveal (scroll animations), useCountUp (animated counters)
├── styles/             # One stylesheet per section/component, imported from index.css
├── App.jsx
├── main.jsx
└── index.css           # Design tokens + base styles + style imports
```

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Visit the printed local URL (typically `http://localhost:5173`).

## Production build

```bash
npm run build
```

Output is written to `dist/`. Preview it locally with:

```bash
npm run preview
```

## Deployment

No backend is required — this is a fully static build.

### Vercel

1. Push this project to a GitHub repository.
2. In Vercel, click **New Project** and import the repo.
3. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
4. Deploy.

### Netlify

1. Push the project to GitHub (or drag-and-drop the `dist/` folder after building).
2. In Netlify, **New site from Git**, select the repo.
3. Build command: `npm run build`. Publish directory: `dist`.
4. Deploy.

### GitHub Pages

1. Build the project: `npm run build`.
2. Set `base` in `vite.config.js` to your repo name, e.g. `base: '/your-repo-name/'`.
3. Rebuild, then publish the contents of `dist/` to the `gh-pages` branch (e.g. using the `gh-pages` npm package or GitHub Actions).

## Notes

- All imagery is sourced from Unsplash and centralized in `src/data/images.js` for easy replacement.
- The contact form and Join Now modal are intentionally frontend-only demos — no data leaves the browser.
