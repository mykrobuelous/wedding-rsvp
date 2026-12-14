# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

A wedding RSVP single-page app built on the Vite + React + TypeScript template. All four pages are built. The main open gap is that there is no backend for RSVP responses (see RSVP below). It is deployed on Vercel: `vercel.json` rewrites every path to `index.html` so that `BrowserRouter` deep links such as `/rsvp` work on reload.

## Commands

- `npm run dev`: Vite dev server with HMR
- `npm run build`: type-check (`tsc -b`) then production build. This is the main correctness check.
- `npm run lint`: Oxlint (config in `.oxlintrc.json`: react, typescript and oxc plugins; `rules-of-hooks` is an error)
- `npm run preview`: serve the production build
- Formatting: `npx prettier --write <path>`. There is no npm script for it.

No test runner is configured.

## Stack notes

- **React 19 with the React Compiler**, enabled through `@rolldown/plugin-babel` and `reactCompilerPreset()` in `vite.config.ts`. Don't add manual `useMemo`/`useCallback`/`React.memo` for performance; the compiler handles memoization.
- **Routing:** `react-router` v8, imported from `'react-router'` (not `react-router-dom`).
- **Styling:** Tailwind CSS v4 through `@tailwindcss/vite`. There is no `tailwind.config.js`. Theme tokens are defined in the `@theme` block in `src/index.css`, for example `bg-background`, `text-primary-text` and `text-green-hue`. The base layer sets a dark template background (`--color-background: #09090b`) and `text-white` on `body`, so pages must set their own light background and text colours. The wedding palette (`ivory`, `linen`, `butter`, `gold`, `gold-light`, `brown`, `cocoa`) styles all four pages and the Dock. The comment in `index.css` that says "Event page + Dock" is out of date. Use `tailwind-merge` (`twMerge`) to combine the `className` props that components accept.
- Custom `@utility` classes (`box`, `flex-center`, `view-screen`, `grow-item-*`, `item-shadow`, …) live in `src/shared/styles/utilStyles.css`. Its import in `index.css` is currently **commented out**, so these utilities won't work until it is re-enabled.
- Icons come from `lucide-react`.
- TS config: `verbatimModuleSyntax` (type-only imports need `import type`), `erasableSyntaxOnly` (no enums or parameter properties), and `noUnusedLocals`/`noUnusedParameters`.

## Architecture

- `src/main.tsx` → `src/App.tsx` → `src/shared/layout/AppLayout.tsx`. All routes are defined in `AppLayout`.
- Routes: `/` (EventPage, the landing page), `/details` (DetailsPage), `/theme` (ThemePage) and `/rsvp` (RSVPPage). Any other path redirects to `/`. The pages live in `src/pages/`. Every page is a full content page (there are no placeholders left).
- Navigation is a fixed pill tab bar at the bottom of the screen (`src/shared/components/Dock.tsx`) driven by the `DOCK_ITEMS` array. To add a page, add its `<Route>` in `AppLayout` and an entry in `DOCK_ITEMS`. `<main>` has no bottom padding, so each page reserves its own space above the dock (all pages use `pb-36`).
- The active tab is shown by one `bg-cocoa` pill that slides behind the tabs. The tabs are equal-width grid columns, so the pill moves by `activeIndex * 100%` (found by matching `useLocation().pathname` against `DOCK_ITEMS`). Adding a fifth tab means changing `grid-cols-4` and the pill's `w-1/4`.
- **Envelope intro and music:** `AppLayout` owns the single looping `<audio>` element (`assets/wedding-music.mp3`). `EnvelopeIntro` is a full-screen overlay (`z-60`, above the Dock and music button) shown on every page load; the site renders underneath it. Its open tap calls `play()` inside the click handler, because browsers only allow audio with sound after a user gesture, so don't move the `play()` call into an effect or timeout. `MusicToggle` (fixed top-right) receives `audioRef` and syncs its icon from the audio element's `play`/`pause`/`volumechange` events.
- Shared, cross-page code goes under `src/shared/` (`layout/`, `components/`, `styles/`).

## Conventions

- Prettier: 4-space indent, single quotes, semicolons, 100-character line width, trailing commas (es5), LF line endings, and `prettier-plugin-tailwindcss` for class sorting. Some template files (`main.tsx`, `vite.config.ts`, the CSS files) don't follow this yet.
- Components are arrow functions typed `React.FC<Props>`, with an optional `className` prop, and use a default export.
- Files use emoji section-header comments, such as `// 📦 LIBRARIES IMPORT` and `/*🧩 COMPONENT NAME - description*/` under a `/* ==== */` divider line.
- The Event, Details, Theme and RSVP pages use generous fixed (rem) sizes and `min-h-dvh` sections, so the document scrolls when content is taller than the screen. They share a visual language: a spaced uppercase kicker, a large serif `h1` with an italic word, a gold line-diamond-line divider, cards framed as `bg-butter` outer and gold-bordered `bg-ivory` inner, and the floral monogram image (`src/shared/components/Monogram.tsx`, from `assets/monogram.png`) at the end. Each page ends with `pb-36` so the last content scrolls clear of the fixed tab bar.
- **RSVP:** the guest list (invitation code and name) lives in `src/shared/data/guests.ts` as sample data. Input codes are trimmed and upper-cased before an exact match (`normalizeCode` / `findGuestByCode`), so codes in `GUESTS` must be stored in uppercase. There is no backend: confirm/unconfirm responses are saved only in the guest's own browser (`localStorage` key `wedding-rsvp-responses`, mapping code to a boolean), so the couple can't see them yet. Collecting responses for real needs a backend or form service.
