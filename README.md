# Aditya Paul — Portfolio

Minimal, high-contrast single-page developer portfolio for **Aditya Paul** (`adityapaul26`).

## Features

- **Editorial Single-Column Layout** — Centered `max-w-2xl` design with crisp hairline dividers and generous vertical spacing.
- **Dark & Light Themes** — Catppuccin-inspired dark default (`#0d1117`) and light mode (`#fafbfc`) with a header toggle and `localStorage` persistence without flash on load.
- **ListenBrainz Now-Playing Widget** — Corner status box fetching live listening data via `/api/listenbrainz` (`/playing-now` with fallback to `/listens?count=1`), displaying a spinning CD disc thumbnail while playing and Cover Art Archive / iTunes artwork lookup.
- **Interactive Polish** — Expandable secondary projects list (`CPBuddy`, `Inkspire`) and one-click email copy with inline `"copied"` feedback.

## Tech Stack

- **Framework:** Next.js 16 (App Router) & React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Typography:** `Inter`, `JetBrains Mono`, and `Instrument Serif` via `next/font/google`

## Getting Started

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Optional Configuration

- **ListenBrainz Username:** Set `LISTENBRAINZ_USERNAME` in `.env.local` to override the default (`lightangel26`):
  ```env
  LISTENBRAINZ_USERNAME=lightangel26
  ```
- **Resume PDF:** Place your resume at `public/resume.pdf` to serve the `/resume.pdf` link in the intro section.

## Project Structure

```text
src/
├── app/
│   ├── api/listenbrainz/route.ts   # ListenBrainz + cover art API handler
│   ├── globals.css                 # Theme tokens, light/dark variables, keyframes
│   ├── icon.svg                    # Site monogram icon
│   ├── layout.tsx                  # Fonts, metadata, and no-flash theme script
│   └── page.tsx                    # Main portfolio page
├── components/
│   ├── CopyEmailButton.tsx         # Clipboard copy micro-interaction
│   ├── MoreProjects.tsx            # Collapsible secondary projects list
│   ├── NowPlayingBox.tsx           # ListenBrainz corner widget
│   ├── ProjectRow.tsx              # Project list item
│   └── ThemeToggle.tsx             # Dark/light theme toggle button
├── data/
│   └── portfolio.ts                # Bio, links, projects, experience, and stack
└── types/
    └── listenbrainz.ts             # Shared ListenBrainz response types
```

## Scripts

- `npm run dev` — Start local development server
- `npm run build` — Build for production
- `npm run start` — Start production server
- `npm run lint` — Run ESLint
