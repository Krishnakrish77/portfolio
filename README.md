# Sarukrishna Ayyamperumal - Portfolio

<p align="center">
  <a href="https://krishnakrish77.github.io/portfolio/"><img src="https://img.shields.io/badge/Live-krishnakrish77.github.io%2Fportfolio-0B63CE?style=flat-square&amp;logo=googlechrome&amp;logoColor=white" alt="Live site"></a>
  &nbsp;&nbsp;
  <a href="https://astro.build/"><img src="https://img.shields.io/badge/Astro-7.5.2-FF5D01?style=flat-square&amp;logo=astro&amp;logoColor=white" alt="Astro 7.5.2"></a>
  &nbsp;&nbsp;
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&amp;logo=typescript&amp;logoColor=white" alt="TypeScript 5.9"></a>
  &nbsp;&nbsp;
  <a href="https://threejs.org/"><img src="https://img.shields.io/badge/Three.js-0.187-000000?style=flat-square&amp;logo=threedotjs&amp;logoColor=white" alt="Three.js 0.187"></a>
  &nbsp;&nbsp;
  <a href="https://nodejs.org/"><img src="https://img.shields.io/badge/Node-%3E%3D22.23.4-5FA04E?style=flat-square&amp;logo=nodedotjs&amp;logoColor=white" alt="Node.js 22.23.4 or newer"></a>
  &nbsp;&nbsp;
  <img src="https://img.shields.io/badge/GitHub%20Pages-live-222222?style=flat-square&amp;logo=githubpages&amp;logoColor=white" alt="Deployed on GitHub Pages">
</p>

**Live site:** https://krishnakrish77.github.io/portfolio/

Personal portfolio of Sarukrishna Ayyamperumal, a Software Development Engineer in Test (SDET) at Workato and an M.Tech Artificial Intelligence & Machine Learning student at BITS Pilani. The site brings together work across agentic quality, enterprise integration, and applied machine learning, along with projects, technical writing, and experience.

Built with Astro as a static, HTML-first site. Content and navigation work without JavaScript; WebGL visuals are optional enhancements with inline SVG fallbacks.

## Focus areas

- **Agentic quality and AI-assisted testing** - testing AI systems where results are probabilistic, keeping deterministic checks and human review in the loop.
- **Enterprise integration** - connector development, API management, and platform quality across business systems.
- **Applied machine learning** - model evaluation, LLM tooling, and local inference experiments.

## About

- **Workato** - SDET (Sep 2025 - Present). Quality across a monolith and several microservices, AI-assisted test design and automation, migration from a legacy test management tool to Allure TestOps, and contributions to agentic tooling around the Genie Headless API and MCP.
- **Esko** - QA Engineer Trainee to QA Engineer II (Oct 2021 - Sep 2025). Cloud QA, integration platform R&D, connectors for Adobe AEM, Veeva Vault, and Salsify, product ownership, and the launch of a new API management solution. Finalist at Esko Innovation Days 2025 for the cloud architecture behind Nexus.
- **Education** - M.Tech, Artificial Intelligence & Machine Learning, BITS Pilani (expected 2028); B.E., Printing Technology, College of Engineering, Guindy (2017 - 2021).

## What is in the site

| Route | Contents |
| --- | --- |
| `/` | Introduction, at-a-glance summary, selected work, working approach, skills, experience, education, recognition, certifications, and contact section |
| `/work/` | Three detailed work stories: Workato, Esko, and Applied AI / ML |
| `/projects/` | Selected open-source and applied projects |
| `/blog/` | Technical writing, including the Raspberry Pi 5 local AI series |
| `/404.html` | Custom not-found page |

Also generated: `sitemap-index.xml`, `robots.txt`, `llms.txt`, and `site.webmanifest`.

## Selected projects

<p align="center">
  <a href="https://github.com/Krishnakrish77/genie-api-sdk">
    <img width="48%" src="https://github-readme-stats.vercel.app/api/pin/?username=Krishnakrish77&amp;repo=genie-api-sdk&amp;hide_border=true&amp;bg_color=0B1B33&amp;title_color=8AB4F8&amp;text_color=D7E1F2&amp;icon_color=7AA2F7" alt="genie-api-sdk repository card">
  </a>
  <a href="https://github.com/Krishnakrish77/dry-bean-classifier">
    <img width="48%" src="https://github-readme-stats.vercel.app/api/pin/?username=Krishnakrish77&amp;repo=dry-bean-classifier&amp;hide_border=true&amp;bg_color=0B1B33&amp;title_color=8AB4F8&amp;text_color=D7E1F2&amp;icon_color=7AA2F7" alt="dry-bean-classifier repository card">
  </a>
</p>

- **[PrintSight](https://github.com/Krishnakrish77/printsight)** - ML pipeline and Streamlit app that predicts barcode readability from image, lighting, and decoder features, with proxy labels from reference decoding and perturbation tests.
- **[TeleDirect7Bot](https://github.com/Krishnakrish77/TeleDirect7Bot)** - Python service and React web app built around a Telegram channel, with TMDB-enriched search, HLS streaming, watch progress, watchlists, admin tools, and optional library-grounded AI picks.
- **[Career Coach](https://github.com/Krishnakrish77/career-coach)** - Chrome extension and dashboard for saving roles, finding openings, checking resume ATS readiness, tailoring applications, and organizing interview preparation.
- **[MovieR](https://github.com/Krishnakrish77/movier)** - Cross-platform Expo app for discovering movies and TV series, managing watchlists, and sharing favorites and chat with friends through Firebase-backed accounts and groups.

Also featured on the live `/projects/` page: Teams Overlay Hider, Mutefy, and AR Business Card.

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Astro 7.5 (static output) |
| Styling | Hand-written CSS with custom properties and light / dark themes |
| Interactive visuals | Three.js 0.187, TypeScript, lazy-loaded client scripts |
| Typography | Fontsource variable fonts: Instrument Sans and Newsreader |
| SEO and discovery | `@astrojs/sitemap`, canonical and Open Graph metadata, JSON-LD, `robots.txt`, `llms.txt` |
| Checks | `astro check` (Astro and TypeScript diagnostics) |
| Deployment | GitHub Actions to GitHub Pages |

The site makes no client-side LLM or API calls and requires no API keys.

## Design and engineering principles

- **HTML-first progressive enhancement** - every page is prerendered. Navigation, content, and links remain usable when JavaScript is unavailable. The mobile menu is only collapsed behind a toggle when JavaScript is available.
- **Optional visuals** - Three.js scenes are dynamically imported after load or when scrolled into view. Their inline SVG fallbacks stay visible when WebGL, JavaScript, or data-saving conditions skip loading.
- **Accessibility** - semantic landmarks, a skip link, visible focus states, keyboard-accessible navigation, a motion pause control, and a theme toggle that is hidden without JavaScript.
- **Theme support** - follows `prefers-color-scheme` on first visit and persists an explicit user choice in `localStorage` under `theme`.
- **Motion and performance** - `prefers-reduced-motion` and `navigator.connection.saveData` skip Three.js. Scenes pause offscreen or when the page is hidden and cap rendering at 1.5x device pixel ratio.
- **Single content source** - profile, work stories, projects, experience, articles, and metadata live in `src/data/site.ts`.
- **Base-path aware URLs** - internal links, assets, canonical URLs, sitemap entries, robots, llms.txt, and the web manifest flow through helpers in `src/utils/url.ts` and the Astro `site` / `base` configuration.

## Architecture at a glance

```mermaid
flowchart LR
    data["src/data/site.ts"] --> pages["Astro pages and components"]
    pages --> static["Static HTML and CSS"]
    static --> fallback["Inline SVG visuals"]
    static --> enhance["Progressive enhancement"]
    enhance --> three["Three.js scenes (optional)"]
    static --> dist["dist/"]
    dist --> pagesHost["GitHub Pages"]
```

## Getting started

Requires Node `>=22.23.4` (Node 24 LTS recommended; `.nvmrc` is set to `24`).

```bash
npm install
npm run dev        # local development server
npm run check      # Astro and TypeScript diagnostics
npm run build      # astro check && astro build -> dist/
npm run preview    # preview the production build
```

If your shell selects an older Node version, put your newer install first on `PATH`, for example:

```bash
export PATH="/opt/homebrew/opt/node/bin:$PATH"
node -v
```

## Project structure

```text
.
├── .github/workflows/deploy.yml    # GitHub Pages build and deploy workflow
├── astro.config.mjs                # Site URL, base path, sitemap, static output
├── public/
│   ├── favicon.svg
│   ├── og-cover.svg / og-cover.png
│   ├── apple-touch-icon.png
│   └── logos/                      # Employer, institution, and credential-issuer marks
├── src/
│   ├── components/                 # Header, Hero, sections, footer, layout, icons
│   ├── data/site.ts                # All editable content and metadata
│   ├── pages/                      # Home, work, projects, blog, 404, generated routes
│   ├── scripts/                    # Three.js scenes, motion and glow helpers
│   ├── styles/                     # base, sections, pages, global CSS
│   └── utils/                      # Base-aware URLs and JSON-LD serialization
├── THIRD_PARTY_NOTICES.md
└── package.json
```

## Editing content

1. Edit `src/data/site.ts` for profile details, SEO metadata, proof points, work stories, approach steps, skills, experience, education, recognition, certifications, projects, and articles.
2. Use `url()` from `src/utils/url.ts` for internal links and asset paths so the deployment base path stays consistent.
3. Replace organisation logos in `public/logos/` and update their intrinsic dimensions in `src/data/site.ts`.
4. Update `caption`/metadata and page copy in `src/pages/` when adding a new route or section.

### Content boundaries

- Workato material is intentionally high-level. The site contains no internal metrics, customer names, or confidential implementation details.
- There is no résumé page, link, or PDF by design.
- Projects list original repositories only; forks are not curated.
- The blog highlights technical writing; unrelated fiction posts are excluded.

## Deployment

Deployment is handled by `.github/workflows/deploy.yml` on pushes to `main` or `master`, or by manual `workflow_dispatch`.

1. Push the repository to GitHub.
2. In **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.
3. The workflow installs with `npm ci`, runs `npm run build`, uploads `dist/`, and deploys with `actions/deploy-pages`.

Configuration in `astro.config.mjs`:

- `SITE_URL` defaults to `https://krishnakrish77.github.io`
- `BASE_PATH` defaults to `/portfolio`

The workflow sets both variables explicitly to match the deployed GitHub Pages project URL. All generated URLs flow through the shared URL helpers. If the base path or domain changes, update the workflow environment values, the defaults in `astro.config.mjs`, and the URL text in `public/og-cover.svg` (then regenerate `public/og-cover.png`).

## Verification

```bash
npm run check
npm run build
npm run preview
```

Before deploying, confirm that the base path is applied consistently to links, assets, canonical and Open Graph URLs, the web manifest, sitemap, robots, and llms.txt.

## Contact

- **Email:** [a.sarukrishna@gmail.com](mailto:a.sarukrishna@gmail.com)
- **LinkedIn:** [linkedin.com/in/sarukrishna-a-119a5681](https://www.linkedin.com/in/sarukrishna-a-119a5681)
- **GitHub:** [github.com/Krishnakrish77](https://github.com/Krishnakrish77)
- **Writing:** [voiceofsk.blogspot.com](https://voiceofsk.blogspot.com/)

## Credits

Third-party packages, fonts, and design credits are documented in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). Organisation names, logos, and marks belong to their respective owners and are referenced for factual description of experience and education.
