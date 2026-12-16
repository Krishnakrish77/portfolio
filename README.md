# Sarukrishna Ayyamperumal - Portfolio

A light, editorial portfolio for AI engineering and agentic quality work, built with Astro and selectively enhanced with Three.js. Content is static HTML and works without JavaScript; interactive visuals fall back to deterministic inline SVGs.

## Stack

- **Astro 7** static site generation
- **Three.js** for the hero neural mesh and skill-cluster field (lazy-loaded, progressive enhancement)
- **Fontsource** - Instrument Sans (UI) and Newsreader (editorial serif)
- **@astrojs/sitemap** for `sitemap-index.xml`

## Local development

Requires Node `>=22.23.4` (Node 24 LTS recommended; `.nvmrc` is set to 24).

```bash
npm install
npm run dev        # local dev server
npm run check      # astro check (TypeScript + Astro diagnostics)
npm run build      # astro check && astro build -> dist/
npm run preview    # preview the production build
```

If your shell picks up an older Node, point `PATH` at your newer install first, e.g.:

```bash
export PATH="/opt/homebrew/opt/node/bin:$PATH"
node -v
```

## Project structure

```text
src/
  components/     Header, Hero, SkillField, WorkflowLoop, ContactCta, BaseLayout, ...
  data/site.ts    All editable content: profile, roles, projects, articles, SEO
  pages/          index, work, projects, blog, 404, robots.txt, llms.txt, site.webmanifest
  scripts/        Three.js scenes (hero-network.ts, skill-field.ts) + glow texture cache
  styles/         base.css, sections.css, pages.css (imported by global.css)
  utils/          base-aware URL and JSON-LD serialization helpers
public/           favicon.svg, og-cover.svg/png, apple-touch-icon.png, .nojekyll
.github/workflows/deploy.yml
```

Edit content in `src/data/site.ts`; do not hardcode internal paths - use `url()` from `src/utils/url.ts` so the base path stays consistent.

## URL strategy: `/portfolio` now, root later

Defaults in `astro.config.mjs`:

- `SITE_URL=https://krishnakrish77.github.io`
- `BASE_PATH=/portfolio`

The deployed project URL is `https://krishnakrish77.github.io/portfolio/`.

All internal links, assets, canonical URLs, sitemap entries, `robots.txt`, `llms.txt`, and the web manifest flow through `url()` / `absoluteUrl()` / Astro's `site` + `base`.

### Migrating to the root user site later

GitHub Pages project sites live under `/<repo>`; a root site requires the repository to be named `Krishnakrish77.github.io`.

1. Update deployment config:
   - `BASE_PATH=/` (set `base` default in `astro.config.mjs`, or pass `BASE_PATH=/` in the workflow).
   - Keep `SITE_URL=https://krishnakrish77.github.io` (no trailing slash).
   - In `.github/workflows/deploy.yml`, change `BASE_PATH: /portfolio` to `BASE_PATH: /`.
2. Update the URL line in `public/og-cover.svg` and regenerate `public/og-cover.png` (the SVG is a static asset, not processed by Astro).
3. Build and verify `dist/` has `index.html`, `work/`, `projects/`, `blog/`, `404.html`, `sitemap-index.xml`, `robots.txt`, `llms.txt`.
4. Deploy the built output to the `Krishnakrish77.github.io` repository (GitHub Actions → Pages) and remove/retire the old `/portfolio` repo deployment if desired.

GitHub Pages does not support server-side redirects; old `/portfolio/...` URLs will not redirect automatically. Update external links or leave the project site deployed as-is until links are moved.

## GitHub Pages deployment

1. Push this repository to `Krishnakrish77/portfolio` (or any repo name with the matching `BASE_PATH`).
2. In GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Push to `master` or `main` (or run the workflow manually). `.github/workflows/deploy.yml` runs `npm ci`, `npm run build`, uploads `dist/`, and deploys via `actions/deploy-pages`.
4. The workflow sets `SITE_URL` and `BASE_PATH` explicitly; keep them aligned with the repository/page URL.

## Content and scope notes

- **No résumé page, link, or PDF** is part of this site by design.
- **Workato content is high-level only**; no internal metrics, customer names, or confidential implementation details.
- **Blog** features the technical blog post on local AI with a Raspberry Pi 5; fiction posts are intentionally excluded.
- **Projects** lists original repositories only; forks are not curated here.
- The site makes **no client-side LLM/API calls** and requires no API keys.

## Accessibility, motion, and performance

- Semantic landmarks, skip link, visible focus states, keyboard-accessible mobile menu and motion pause toggle.
- Theme follows `prefers-color-scheme` on first visit; user choice persists via `localStorage` (`theme`).
- `prefers-reduced-motion` or `navigator.connection.saveData` skips loading Three.js; the inline SVG fallback stays visible.
- Three.js scenes are dynamically imported after load/idle or when scrolled near the skill section, paused when offscreen/hidden, and capped at 1.5× device pixel ratio.
- The mobile menu is hidden behind a toggle only when JavaScript is available; without JS, navigation remains visible and usable.

## Verification

```bash
npm run check
npm run build
npm run preview
```

After building, confirm the `/portfolio/` base is applied everywhere (links, assets, canonical/OG URLs, manifest, sitemap, robots).
