# AGENTS.md

Single-page portfolio for Aditya Paul. Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4. No test suite or database.

## Commands

- `npm run dev` — dev server at http://localhost:3000
- `npm run build` / `npm run start` — production build / serve
- `npm run lint` — ESLint (flat config in `eslint.config.mjs`; no args and no `--fix` passed)
- `npx tsc --noEmit` — typecheck (there is no `typecheck` script)

Run `npm run lint` and `npx tsc --noEmit` after edits; both pass on the current tree.

## Architecture

- `src/app/page.tsx` is the server-rendered single page; `src/app/layout.tsx` owns fonts, metadata, and theme init.
- All portfolio copy, project/experience/stack entries, and links live in `src/data/portfolio.ts`. Edit content there, not in components.
- `src/app/api/listenbrainz/route.ts` is the only API route. It proxies ListenBrainz (`playing-now`, falling back to latest listen) plus Cover Art Archive / iTunes cover lookups. `LISTENBRAINZ_USERNAME` overrides the default `lightangel26`.
- `NowPlayingBox` polls `/api/listenbrainz` every 30s while visible and falls back to `lightangel26` in its profile link if data hasn't loaded — update that fallback alongside the API route default.
- `src/lib/site.ts` resolves the canonical origin (`NEXT_PUBLIC_SITE_URL`, Vercel env vars, else localhost) and is shared by metadata, `robots.ts`, and `sitemap.ts`. `sitemap.ts` has a hardcoded `lastModified`.
- README's file tree omits newer files (`src/lib/site.ts`, `KolkataClock.tsx`, `robots.ts`, `sitemap.ts`); trust the tree.

## Theming & styling gotchas

- Dark is the default via `:root`; light mode is the `html.light` class, not a media query or `data-theme`. Tokens are CSS variables in `globals.css`, exposed via `@theme inline` as Tailwind utilities: use `bg-canvas`, `bg-surface`, `text-ink`, `text-muted`, `border-line`, `border-line-strong`, `text-accent` etc. Don't hardcode colors.
- To avoid a theme flash, `layout.tsx` injects a `beforeInteractive` script that adds `light` from `localStorage.theme`. `ThemeToggle` subscribes with `useSyncExternalStore`, toggles the class, writes `localStorage`, and dispatches `portfolio-theme-change`. Keep these three mechanisms in sync.
- Tailwind v4 is wired through a custom `@tailwindcss/turbopack` loader rule in `next.config.ts` (not PostCSS). `next.config.ts` also sets `cacheComponents: true` and `partialPrefetching: true`.
- Remote cover images use `next/image` with `unoptimized`; `next.config.ts` has no `images.remotePatterns`, so don't remove that prop for third-party artwork hosts.
- `KolkataClock` renders `null` on the server via `useSyncExternalStore` to avoid hydration mismatch; preserve that pattern for time-dependent UI.

## Next.js version rules

This repo's Next.js is newer than typical training data. Read `node_modules/next/dist/docs/` before changing framework APIs or config.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
