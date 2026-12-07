# ILIVIR3 — Software Projects & Digital Resources

**A bilingual portfolio by ILIV007.**

[![Cloudflare Pages](https://img.shields.io/badge/Cloudflare-F69652?style=for-the-badge&logo=cloudflare&logoColor=white)](https://pages.cloudflare.com/)
[![GitHub](https://img.shields.io/badge/GitHub-ILIV007-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/ILIV007/ILIVIR3-hub)
![Version](https://img.shields.io/badge/Version-11.5.1-blue?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

---

## Overview

ILIVIR3 is the portfolio of ILIV007. It presents 18 projects linked to public repositories checked for this catalogue, five Sity site entries, and Eggino by name only while its source remains pending verification. English is the first-visit default; Persian is available with right-to-left layout and a saved language choice.

The site is a React single-page application. Its current route set is Home (`/`), Projects (`/projects`), Project Details (`/project/:slug`), Services (`/services`), About (`/about`), and Contact (`/contact`).

## Current portfolio

The catalogue contains 18 projects linked to public repositories, five Sity site entries, and one name-only item awaiting a source:

- **Arkeen Serpent** — a space-themed Snake-style arcade game and Telegram Mini App: [repository](https://github.com/ILIV007/arkeen-serpent), [public game](https://arkeen-serpent.pages.dev/).
- **CV Website** — a bilingual portfolio and CV: [repository](https://github.com/ILIV007/Cv-website), [public site](https://iliv007-cv.vercel.app/).
- **Donate** — a peer-to-peer crypto donation page: [repository](https://github.com/ILIV007/Donate), [public page](https://donate-iv.pages.dev/).
- **ILIV007 Profile** — a developer profile for software projects: [repository](https://github.com/ILIV007/ILIV007).
- **ILIVIR3 Hub** — a portal for the ILIVIR3 Telegram bot ecosystem: [repository](https://github.com/ILIV007/ILIVIR3-hub), [public site](https://ilivir3.pages.dev/).
- **IVAI App** — an Android harness for bounded AI-agent workflows: [repository](https://github.com/ILIV007/IVAI-App).
- **IVAI Bot** — an English-first Telegram AI assistant with optional Persian: [repository](https://github.com/ILIV007/IVAI-bot), [bot page](https://t.me/IVAI_Llm_bot).
- **Lyra** — a multilingual Telegram bot for turning ideas into AI prompts: [repository](https://github.com/ILIV007/Lyra), [bot page](https://t.me/Lyra_IVbot).
- **MeridianFeed** — a V2Ray collection, verification, and publishing pipeline: [repository](https://github.com/ILIV007/MeridianFeed).
- **pixellores** — a Persian-language Telegram gaming editorial system: [repository](https://github.com/ILIV007/pixellores).
- **Prime Agent** — a curated agent-skill collection and machine-readable manifest: [repository](https://github.com/ILIV007/Prime-agent), [public site](https://iliv007.github.io/Prime-agent/). Its portfolio artwork is conceptual, not a product screenshot.
- **Proxiv3** — a Telegram MTProto proxy-distribution bot and verification pipeline: [repository](https://github.com/ILIV007/Proxiv3), [bot page](https://t.me/Prox_IVbot).
- **Smart Alarm IoT** — embedded alarm hardware with a Flask monitoring and control service: [repository](https://github.com/ILIV007/Smart-Alarm-IoT).
- **Store Management SQL** — a SQL Server database for store, inventory, and sales workflows: [repository](https://github.com/ILIV007/Store-Management-SQL).
- **TradeAgent IV** — a serverless crypto-market information project with Telegram updates: [repository](https://github.com/ILIV007/TradeAgentIV), [public channel](https://t.me/TradeAgentIV).
- **Void Ads** — a browser extension for ad/tracker blocking, consent-wall removal, and session separation: [repository](https://github.com/ILIV007/Void-ads), [public site](https://iliv007.github.io/Void-ads/).
- **win-opt** — a PowerShell wizard for Windows health checks, cleanup, and diagnostics: [repository](https://github.com/ILIV007/win-opt), [public site](https://iliv007.github.io/win-opt/).
- **Zoom SALK** — a computer-vision study evaluating ZoomNeXt for camouflaged object detection: [repository](https://github.com/ILIV007/Zoom-SALK).
- **Launch** — a fictional launch-planning workspace demo: [live concept site](https://sity-launch.pages.dev/).
- **Pulse** — a dashboard demo that displays synthetic activation and retention analytics: [live demo](https://sity-pulse.pages.dev/).
- **Atlas** — an interactive gallery of five sample visual field notes: [live site](https://sity-atlas.pages.dev/).
- **Learn** — a sample editorial library of essays, field notes, and short courses; its content is fictional: [live demo](https://sity-learn.pages.dev/).
- **Flow** — a local-only guided intake demo for service requests; nothing is sent: [live demo](https://sity-flow.pages.dev/).
- **Eggino** — name only; details, imagery, and external links remain omitted pending a verifiable public source.

The [portfolio sources register](docs/sources/2026-12-06-ilivir3-portfolio-sources.md) records repository eligibility, README evidence, checked destinations, and Sity screenshot provenance. Sity source code and account/deployment configuration remain separate from this repository. The [typeface source note](docs/sources/2026-12-06-typeface-sources.md) records the official font upstreams and bundled licenses.

## Key features

- Eighteen public-repository project entries and five Sity site-only showcases, plus name-only Eggino pending verification, with bilingual cards and detail pages.
- Bilingual category filters, project-specific external links, and source-status handling for sparse records.
- English-first English/Persian copy, persistent language selection, and RTL support.
- Responsive editorial layout, keyboard-accessible navigation, and reduced-motion support.
- Deferred Three.js hero artwork with a static poster fallback for mobile, reduced motion, and unsupported WebGL.
- Route-specific page titles and descriptions, canonical URLs, Open Graph metadata, `sitemap.xml`, and a web app manifest.

## Technology

- **Framework:** React 19 + TypeScript 5
- **Build tool:** Vite 6
- **Styling:** Tailwind CSS 4
- **3D:** Three.js + `@react-three/fiber`
- **Animation:** Motion
- **Icons:** `lucide-react`
- **Routing:** React Router 7
- **Hosting target:** Cloudflare Pages

## Local development

### Requirements

- Node.js 20.x or 22+ (the repository pins Node 20 in `.nvmrc`; the current dependency lock requires Node 20 or 22+).
- npm

### Setup

```bash
git clone https://github.com/ILIV007/ILIVIR3-hub.git
cd ILIVIR3-hub
npm install
npm run dev
```

Open `http://localhost:5173`.

### Build and checks

```bash
npm run build      # Type-check and production build to /dist
npm run preview    # Preview the production build locally
npm run typecheck  # Type-check only
npm run lint       # ESLint
```

## Deployment

The repository is configured to deploy to Cloudflare Pages when changes are pushed to the `main` branch. The following are the existing manual deployment instructions; this Phase 1 work has not been deployed.

```bash
npm install -g wrangler
wrangler login
npm run build
wrangler pages deploy dist
```

## Project structure

```text
public/                  Static site metadata, fonts, and portfolio media
src/
  components/layout/      Shared navigation, footer, and scroll progress
  components/projects/   Project cards
  components/sections/   Home-page sections and the static artwork poster
  components/three/      Deferred Three.js hero scene
  context/                English/Persian language state
  data/                   Curated project and social-link data
  hooks/                  Viewport and reduced-motion hooks
  pages/                  Home, Projects, Project Details, Services, About,
                          Contact, and NotFound routes
  styles/                 Tailwind theme and application styles
index.html                Base document metadata
package.json              Scripts and runtime requirements
vite.config.ts            Build and code-splitting configuration
```

Some legacy components and data files remain in the source tree, but they are not mounted by the active route set above.

## Project attribution

`src/data/projects.ts` supports optional `ownership` (`"solo"` or `"shared"`) and `contributors` (confirmed names with optional roles). Both fields remain absent from current project records; add them to an individual record only when the attribution is confirmed. Do not infer contributors from repository metadata, add placeholder names or roles, or imply a team in public copy. This is project metadata only, not a team-management feature.

## Language and accessibility

- English is shown on a first visit; an explicitly selected language is saved in `localStorage`.
- The language control switches between English and Persian and updates the document's `lang` and `dir` attributes.
- Persian content uses right-to-left layout and the self-hosted Vazirmatn variable font; Latin text uses the self-hosted Bricolage Grotesque family. Both upstream SIL Open Font License 1.1 notices are bundled in `public/fonts/`.
- The interface includes keyboard navigation and reduced-motion behavior; the 3D scene is not loaded for mobile or reduced-motion contexts.

## Performance notes

- React, Motion, icons, and Three.js are separated into build chunks; secondary routes are lazy-loaded.
- The hero scene is deferred until it is useful, while the poster remains visible if WebGL is unavailable or reduced motion is requested.
- Static assets use the cache rules in `public/_headers`.

## Contact

- **Portfolio:** [ilivir3.pages.dev](https://ilivir3.pages.dev/)
- **Contact page:** [ilivir3.pages.dev/contact](https://ilivir3.pages.dev/contact)
- **GitHub:** [@ILIV007](https://github.com/ILIV007)
- **Email:** [iliv007@proton.me](mailto:iliv007@proton.me)
- **Telegram:** [@ILIVIR3](https://t.me/ILIVIR3)

## Contributing

Contributions are welcome. Fork the repository, create a feature branch, make your changes, and open a pull request.

## License

Distributed under the MIT License. See `LICENSE` for details.

## Changelog

The entries below v11.5.1 are historical release notes. They describe earlier repository states and do not define the current route or project inventory above.

### v11.5.1 — Editorial Atelier portfolio

- Reframed the site as a bilingual portfolio across Home, Projects, Project Details, Services, About, and Contact.
- Replaced the current showcase with Eggino (pending verification), IVAI Bot, Void Ads, and Prime Agent.
- Refreshed shared navigation, project presentation, route metadata, sitemap, web manifest, and Open Graph artwork.
- Added a static poster fallback behind the deferred hero artwork.

### v11.4.0 — Bug fixes from full code audit

- **CRITICAL**: Generated PNG OG image (`og-image.png`) — SVG was unsupported by Facebook/Twitter/LinkedIn/Slack previews
- **HIGH**: Added per-project SEO — every project detail page now has its own title/description/OG tags
- **HIGH**: Added 404-specific SEO — 404 page now shows "Page Not Found" instead of homepage title
- **HIGH**: Fixed RTL bug in Contact.tsx — `md:text-left` → `md:text-start`
- **HIGH**: Fixed Donate URL mismatch — DonateCTA now uses the same URL as the projects data
- **HIGH**: Memoized LangContext value — prevents unnecessary re-renders on every navigation
- **HIGH**: Removed misleading JSON-LD SearchAction (no actual search functionality exists)
- **MEDIUM**: Removed unused `@react-three/drei` dependency (was in deps but never imported)
- **MEDIUM**: Removed dead `lightRef` + misleading comment in AICore.tsx
- **MEDIUM**: Added Escape key + route-change close behavior to navbar mobile menu
- **MEDIUM**: Added `aria-controls` linking mobile menu button to menu container
- **LOW**: Fixed Hero pulse dot RTL — `ms-2` → `me-2`
- **LOW**: Reorganized imports in Projects.tsx and ProjectDetails.tsx
- **LOW**: Removed redundant `document.documentElement.lang` assignment in Seo.tsx
- Updated Lyra/AI-admin/Fredy descriptions with example channels (@Lyra_IVbot, @ILIVIR3)
- Updated project release dates for new projects to 2026
- Slowed down wormhole animation on 404 page (was too fast)
- Added dim overlay on 404 page for better text readability over the wormhole

### v11.3.0 — Deploy Fix

- **CRITICAL**: Added `prebuild` script that automatically removes stale files from previous versions before `tsc` runs. This fixes the Cloudflare Pages deploy failure caused by old files (Hero.tsx, AIBots.tsx, etc.) persisting when a new zip is extracted over an old checkout.
- The `cleanup-stale.mjs` script is idempotent — safe to run even if files are already gone.
- Both `build` and `typecheck` scripts now run cleanup first.

### v11.2.0 — Wormhole 404 + Polish

- **NEW**: Custom 3D wormhole scene on the 404 page — a cute animated black hole eating everything (particles spiraling inward, glowing accretion disk, pastel palette)
- Restored emoji favicon (🌀) by popular demand
- Fixed WebGL "Context Lost" warning by adding proper canvas cleanup and dispose lifecycle
- Added lazy-mount to 404 wormhole scene (only loads when 404 actually renders)
- Reduced-motion users get a static fallback instead of the animated scene

### v11.1.0 — Content Update

- Added 7 new projects from GitHub research: AI Admin, Lyra, Fredy, Hades Army, Pixoris, AtlasEA, XO Game
- Updated existing projects (TradeAgent IV HYBRID, IVAI Bot, Arkeen Serpent, ILIVIR3 Hub) with accurate descriptions
- Project filtering (by status + category) on /projects page
- Project details page now shows version + release date + related projects
- AISystems section now spotlights 4 bots (AI Admin, TradeAgent IV, Lyra, Fredy)
- Timeline expanded to 10 real events from 2024-01 to 2025-12
- TechFeed updated with 6 fresh items

### v11.0.0 — Refactor & Debug Release

Major refactor focused on bug fixes, dead-code removal, performance, accessibility, and SEO.

**Breaking / structural:**
- Removed 17 dead-code files (unused three/sections/hooks/router/lib/CSS)
- Removed legacy `tailwind.config.js` (Tailwind v4 uses CSS-first `@theme`)
- Removed duplicate `techFeedItems` data in `stats.ts`

**Bug fixes:**
- `Button` now distinguishes internal vs external links; `target="_blank"` only for external
- `LangContext` persists choice to `localStorage`, syncs `<html lang>` and `<html dir>`, detects browser language
- Fixed broken `#projects` anchor → router `to="/projects"`
- Replaced `<Radio>` icon for YouTube with `<Youtube>` across the codebase
- `ProjectDetails` now renders `<NotFound />` via `<Navigate>` instead of redirecting to `/404`
- Fixed invalid `<a><a>` nesting in project cards via stretched-link pattern
- Fixed invalid `<button>` inside `<a>` in NotFound / ProjectDetails
- Removed `as any` cast in `TechFeed` (typed Badge variants)
- `wrangler.toml` `compatibility_date` corrected to a valid past date

**AI Systems mobile bug:**
- Horizontal-scroll / "stretchy" drag on mobile fixed via `min-w-0` + `overflow-hidden`
- Eliminated content repetition by giving each bot card a distinct accent, tagline, and CTA
- Feature grid now collapses to single column on mobile for compactness

**CSS / Styling:**
- Defined missing `animate-gradient` keyframes (was referenced but never defined)
- Loaded **Vazirmatn** font for proper Persian text rendering
- Added `prefers-reduced-motion` media query for accessibility
- Added `overflow-x: hidden` on `body`

**Performance (5× smaller initial bundle):**
- Code-splitting via `manualChunks`: `react-vendor`, `three-vendor`, `motion-vendor`, `icons-vendor`
- Lazy-loaded secondary routes (`/projects`, `/project/:slug`, `/lab`, `/404`)
- Lazy-mounted hero 3D scene (only when scrolled into view on `lg+` screens)
- Merged two separate Canvases into one in Hero (halves WebGL context cost)
- Initial bundle: **363 KB → 78 KB gzip**

**SEO / Meta:**
- Added Open Graph, Twitter Card, canonical URL
- Added `sitemap.xml` and updated `robots.txt` with sitemap reference
- Branded SVG `favicon.svg` and `og-image.svg`
- Dynamic `<html lang>` based on selected language
- Added `apple-touch-icon`, `color-scheme`, `theme-color`

**Quality / DX:**
- Added `ErrorBoundary` to prevent full-app crashes from Three.js errors
- Added `usePrefersReducedMotion` and `useInView` hooks
- Added ESLint + Prettier configuration
- Added GitHub Actions CI workflow (typecheck + build on PR)
- Added `.gitignore`, `.nvmrc`
- Updated `README.md`, `package.json` (with `engines` field)
- Security headers expanded in `public/_headers`
- Cache headers tuned for static assets

## Roadmap

- [ ] Real-time GitHub stats integration (live stars / commits / forks)
- [ ] Blog / articles section
- [ ] Dark / light theme toggle
- [ ] Multilingual expansion beyond English/Persian
- [ ] PWA offline support

---

<div align="center">
  <i>ILIVIR3 · Software projects &amp; digital resources</i>
  <br>
  <b>Visit:</b> <a href="https://ilivir3.pages.dev/">ilivir3.pages.dev</a>
</div>
