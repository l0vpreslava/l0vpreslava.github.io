# AGENTS.md

Guidance for coding agents working in `l0vpreslava/l0vpreslava.github.io`.

## Project Overview

Static English-language artist portfolio for **l0vpre / l0vpreslava** built with **Svelte 5**, **SvelteKit 3**, and **Vite 8**, deployed to GitHub Pages at `https://l0vpreslava.github.io/`.

- Dual theme/persona: dark theme (`l0vpre`, default) and light theme (`l0vpreslava`), persisted only in `localStorage` under `l0vpre-theme`.
- Fully prerendered static site (`src/routes/+layout.js` sets `prerender = true` and `trailingSlash = 'always'`).
- Zero third-party runtime dependencies and no external font CDNs; uses system sans-serif plus locally bundled `JetBrains Mono` in `static/fonts/`.

## Commands

Requires Node.js `>=22.17.0` (CI runs Node 24) and Git LFS.

```sh
git lfs install --local
git lfs pull
npm ci
npm run dev       # Vite dev server
npm run build     # Production build + static prerender into build/
npm run preview   # Preview built site
```

There is no separate test or lint script configured. Run `npm run build` after changes to verify Svelte compilation, TypeScript/Vite bundling, and static route prerendering.

## Repository Layout

- `vite.config.js` — Configures `sveltekit({ adapter: adapter() })` directly (SvelteKit 3 style; there is no `svelte.config.js`).
- `tsconfig.json` — Strict TypeScript extending `$app/tsconfig.json`.
- `package.json` — Defines `#lib/*` subpath import mapped to `./src/lib/*`.
- `src/app.html` — Base HTML shell with inline theme-init script to prevent light-theme flash before hydration.
- `src/app.css` — Global design tokens (`[data-theme="dark"]`, `[data-theme="light"]`), layout shell, buttons, header/footer, accessibility helpers, and reduced-motion overrides.
- `src/lib/`
  - `artworks.ts` — Artwork catalog, filter tags, object-position focal points, sorted newest-first by ISO date (`YYYY-MM-DD`).
  - `characters.ts` — OC dossier copy, palettes, details, and reference sheet metadata for `l0vpre` and `l0vpreslava`.
  - `theme.ts` — Svelte 5 `createContext` theme provider (`getTheme`, `provideTheme`).
  - `NameSuffix.svelte` — Animated `slava` suffix revealed in light theme.
  - `fonts.css` — Local `@font-face` rules for `JetBrains Mono`.
- `src/routes/`
  - `+layout.js` / `+layout.svelte` — Prerender config, navigation, theme toggle, mobile `<details>` menu, footer, Open Graph defaults.
  - `+page.svelte` / `home.css` — Home hero (theme-switched sketch portrait), selected works teaser, and About section.
  - `portfolio/+page.svelte` — Filterable masonry gallery and native `<dialog>` lightbox with keyboard navigation and hash deep-linking (`/portfolio/#<id>`).
  - `characters/+page.svelte` — Character select cards and hash-driven dossier view (`#l0vpre`, `#l0vpreslava`) with copyable palette swatches and reference downloads.
  - `commissions/+page.svelte` — Interactive commission estimator and copy-ready Telegram order message builder. Base rates are stored in RUB and formatted to USD at `$1 = ₽100`.
- `static/` — Served at site root (`art/`, `images/`, `references/`, `fonts/`, `favicon.svg`).
- `artifacts/` — Gitignored scratch/source directory for drafts, original photos, and retired images. Never reference `artifacts/` from `src/`.

## Conventions & Gotchas

- **Svelte 5 runes**: Use `$state`, `$derived`, `$props`, `{#snippet}`/`{@render}`, and native event attributes (`onclick`, `onkeydown`).
- **Imports**: Import from `#lib/` with `.js` extensions for TS modules (e.g., `#lib/artworks.js`, `#lib/theme.js`) and `.svelte` for components (`#lib/NameSuffix.svelte`).
- **Trailing slashes**: Always include trailing slashes on internal route links (`/portfolio/`, `/commissions/`, `/characters/`), matching `trailingSlash = 'always'`.
- **Artwork & asset coupling**:
  - Each entry in `src/lib/artworks.ts` expects `static/art/<id>.webp` and `static/art/<id>-thumb.webp`.
  - Removing or renaming an artwork ID requires checking hardcoded references in `src/routes/+page.svelte` (`featured`, `selected`), `src/routes/commissions/+page.svelte` (`framings`), `src/routes/+layout.svelte` (`og:image`), and `src/lib/characters.ts` (`references`, cutouts `static/art/<ref-id>-cutout.webp`, and `static/references/<ref-id>.jpg`).
- **Git LFS**: Image formats (`*.avif`, `*.gif`, `*.jpeg`, `*.jpg`, `*.png`, `*.svg`, `*.webp`) are tracked by Git LFS via `.gitattributes`. Ensure Git LFS is installed and hooks are active before committing image changes.
- **Theme contrast & accessibility**:
  - Use `--btn-ink` for text/icons placed on `--accent` backgrounds so contrast holds in both dark (lavender accent + dark ink) and light (steel-blue accent + white ink) themes.
  - Preserve keyboard navigation, focus management, skip link, ARIA attributes, and `@media (prefers-reduced-motion: reduce)` handling.
- **Language**: All user-facing site copy is in English; `README.md` is maintained in Russian.

## Branching & Deployment

- `.github/workflows/pages.yml` builds and deploys to GitHub Pages automatically on every push to `main` (checking out with `lfs: true`).
- Do **not** push or merge unfinished work to `main` unless explicitly asked to deploy. Commit in-progress work on `develop` or a feature branch instead.
