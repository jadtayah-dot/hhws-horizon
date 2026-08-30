# HHWS "Horizon" — Concept-Note Website

A premium, motion-driven concept-note website for the Horizon Hub Workshop Series (HBKU)
workshop *"From Evidence to Action: Data Storytelling for Inclusive and Sustainable Education
Policy in Qatar"* (17–18 January 2027).

Built with **Next.js 16 (App Router) + TypeScript**, **Tailwind CSS v4**, **Framer Motion**,
**GSAP/ScrollTrigger**, **Lenis** smooth scroll, a **custom WebGL-style canvas hero**, and a
fully accessible animated tab system. All copy comes verbatim from the project brief.

## Getting Started

```bash
npm install          # if dependencies are not already installed
npm run dev          # dev server at http://localhost:3000
npm run build        # production build (type-checked)
npm run start        # serve the production build
npm run import:photos  # re-sample Horizon 2025 photos (see below)
```

Node.js is installed at `%LOCALAPPDATA%\Programs\node-v24.16.0-win-x64` and on your user PATH.

## Architecture

- **Single-page, tab-driven** experience. `src/components/site/site-shell.tsx` owns the active
  tab, hash deep-linking (`#about`, `#nominate`, …), back/forward support, and the choreographed
  panel transitions.
- **Design system:** `design-system/MASTER.md` (ink/bone/green/brass palette, Fraunces + Inter +
  Space Grotesk, motion language). Tokens live in `src/app/globals.css` (`@theme`).
- **Core systems:** `src/components/providers/` (reduced-motion context, Lenis), the custom
  cursor (`components/cursor/`), and the scroll-progress bar (`components/nav/`).
- **Sections:** `src/components/sections/` — one component per tab. Copy is centralised in
  `src/lib/content.ts`.

## Content & assets

- **All copy** is in `src/lib/content.ts`, transcribed verbatim from
  `HHWS_Concept_Note_Website_Brief.md`. Nothing is fabricated.
- **Horizon 2025 photos:** `scripts/import-horizon-photos.mjs` samples `N_PER_DAY` (default 12)
  random photos from each of the two local Day folders, resizes to ~1600px, writes WebP + JPG to
  `public/images/horizon-2025/day-{1,2}/`, and emits `manifest.json`. The gallery reads the
  manifest; the Day 1 / Day 2 filter uses the `day` field.

## Nomination form → submission handler

The form has no hard-coded backend. The integration point is `src/lib/submit-nomination.ts`.
**Preferred route:** set `NEXT_PUBLIC_N8N_WEBHOOK_URL` (in `.env.local`) to an n8n Webhook URL
wired to a Google Sheets "Append Row" node. Without it, the form resolves successfully (demo
mode) and logs the payload. Alternatives (Formspree/Getform, `mailto:`) are documented in-file.

## Accessibility & motion

- **0 WCAG 2.1 A/AA violations** (axe-core) across all eight panels.
- Full keyboard support (roving-tabindex tabs, arrow/Home/End keys, focus-trapped lightbox,
  Esc-to-close), visible focus rings, labelled inputs, alt text, AA contrast in both schemes.
- Complete `prefers-reduced-motion` path: Lenis off, hero canvas frozen, instant
  reveals/accordions, custom cursor disabled (native cursor restored). Cursor + heavy motion are
  desktop-only; touch devices get tap interactions.

## Tests

- `scripts/e2e_test.py` — Playwright suite (tabs, hash, expandable cards, cursor, form
  validation/success, gallery filter + lightbox, arrow-key nav, 375/768/1024/1440, reduced
  motion). Screenshots land in `test-artifacts/`.
- `scripts/a11y_test.py` — axe-core WCAG A/AA audit of every panel.

Run with: `py scripts/e2e_test.py` and `py scripts/a11y_test.py` (server must be running).

## Placeholders to confirm before launch

See `PLACEHOLDERS.md`.
