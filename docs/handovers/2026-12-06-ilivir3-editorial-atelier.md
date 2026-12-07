# ILIVIR3 Editorial Atelier — Phase 1 Baseline and Follow-up Handover

## Status at a glance

The approved follow-up implementation is complete on `feat/ilivir3-editorial-atelier`. The implementation and final-acceptance commit `b759b90920150d64f2fe7eda812c8a0c13362fbf` is pushed; this completion record is the subsequent documentation-only commit on the same branch. Existing draft PR #1 remains open, and production, Cloudflare, and Sity remain unchanged; no merge or deployment occurred.

The initial full Ponytail review found that Persian Eggino route metadata fell through to an English generic description; the localized fallback and unit regression test are in place. The final full review found no must-fix issues and one English Projects intro wording issue (“is verified”), corrected to “awaits verification” and checked in browser acceptance. A separate non-blocking pending-oriented CSS naming note on verified image-less cards remains deferred because copy and styling distinguish their states.

## Preview and screenshots

- Historical Phase 1 built preview (verified HTTP 200 at that time; not follow-up acceptance evidence): its temporary sandbox endpoint is historical and is not the current review target.
- Historical local development endpoint (not the current preview): `http://127.0.0.1:5173/`.
- The Phase 1 local endpoint and built-preview forwarding sweep were checked during earlier development. The historical sweep returned HTTP 200 for 10 route variants, with expected titles, canonical URLs, and `og:url` values; it does not cover the expanded repository list or new responsive acceptance matrix.

Requested English and Persian captures (1440 px wide):

- Home, English: `/workspace/ILIVIR3-hub-editorial-atelier/.impeccable/review/home-en.png` (1440×2813)
- Home, Persian RTL: `/workspace/ILIVIR3-hub-editorial-atelier/.impeccable/review/home-fa.png` (1440×2817)
- Projects, English: `/workspace/ILIVIR3-hub-editorial-atelier/.impeccable/review/projects-en.png` (1440×1824)
- Projects, Persian RTL: `/workspace/ILIVIR3-hub-editorial-atelier/.impeccable/review/projects-fa.png` (1440×1799)

Additional responsive review captures:

- Home desktop 1440×1000: `/workspace/ILIVIR3-hub-editorial-atelier/.impeccable/review/impeccable-home/1440x1000-full.png`
- Home mobile 390×844: `/workspace/ILIVIR3-hub-editorial-atelier/.impeccable/review/impeccable-home/390x844-full.png`
- Projects desktop 1440×1000: `/workspace/ILIVIR3-hub-editorial-atelier/.impeccable/review/impeccable-projects/1440x1000-full.png`
- Projects mobile 390×844: `/workspace/ILIVIR3-hub-editorial-atelier/.impeccable/review/impeccable-projects/390x844-full.png`

All eight screenshot files were present and non-empty when checked.

Latest review and built-preview captures:

- Home, English desktop 1440×1000: [second-review capture](../../.impeccable/review/second-review/home-en-desktop-1440x1000.png)
- Home, Persian mobile 390×844: [second-review capture](../../.impeccable/review/second-review/home-fa-mobile-390x844.png)
- Projects, Persian mobile full page: [second-review capture](../../.impeccable/review/second-review/projects-fa-mobile-390-full.png)
- Final built-preview English desktop capture: `/workspace/artifacts/ilivir3/final-forwarded-desktop-1440x1000-en.png`
- Final built-preview Persian mobile capture: `/workspace/artifacts/ilivir3/final-forwarded-mobile-390x844-fa.png`

## Phase 1 showcase source checks (pre-expansion baseline)

- **IVAI Bot:** [repository](https://github.com/ILIV007/IVAI-bot) · [public Telegram bot page](https://t.me/IVAI_Llm_bot)
- **Void Ads:** [repository](https://github.com/ILIV007/Void-ads) · [public site](https://iliv007.github.io/Void-ads/)
- **Prime Agent:** [repository](https://github.com/ILIV007/Prime-agent) · [public site](https://iliv007.github.io/Prime-agent/)
- **Instagram:** [https://www.instagram.com/6lue_kn1gh7/](https://www.instagram.com/6lue_kn1gh7/) (plain social link only; no statement about who manages it)
- **Eggino:** not verified. Public repository search returned no matching repository, and no exact public source, description, or demo has been confirmed. It appears by name only with “Details pending verification”; there is no project claim, image, or outbound action. Billy needs to supply an exact public project reference before the entry can be completed.

The Phase 1 and expanded source evidence is in [`docs/sources/2026-12-06-ilivir3-portfolio-sources.md`](../sources/2026-12-06-ilivir3-portfolio-sources.md). The expanded audit now records all 18 repositories as public, non-fork, unarchived, and on `main`, with README evidence and checked destination results.

## Historical verification results (Phase 1 pre-expansion baseline)

For the Phase 1 baseline, the clean temporary copy was `/tmp/ilivir3-verify.ch2nth`, installed from the restored baseline lockfile. The latest `src/App.tsx` and CI workflow were copied into it before that verification. Commands and results:

- `npx prettier --check .github/workflows/ci.yml` — exit 0; formatting passed.
- `npm run test:route-metadata` — 3 passed, 0 failed. The tests cover valid single decoding, malformed `%E0` slug rejection, and root/trailing-slash normalization. The test imports the real TypeScript helper through Vite SSR.
- `npm run lint` — exit 0.
- `npm run typecheck` — exit 0.
- `npm run build` — exit 0. Vite still warns that the Three.js vendor chunk is 873.19 kB (235.64 kB gzip), above its 700 kB advisory threshold.
- `git diff --check` — clean.
- `npm audit --json` — exit 1: 8 affected package entries (7 moderate, 1 critical). All entries are development dependencies; no audit fix was applied.

The Phase 1 browser sweep checked `/`, `/projects`, `/projects/`, `/project/eggino`, `/project/ivai-bot/`, `/project/void-ads`, `/project/prime-agent`, `/services`, `/about`, and `/contact`. All returned 200 and the expected title/canonical/OG metadata. `/sitemap.xml`, `/site.webmanifest`, and `/og-image.svg` also returned 200. The sweep recorded zero page errors and zero failed requests; it predates the expanded catalogue.

The local checks ran under Node v24.22.1. CI is configured for `ubuntu-latest` and the repository’s `.nvmrc` Node version. The original local-only verification predated the push; afterward, GitHub reported 2/2 successful checks on the pre-handover PR head `0f6064d3503a9bcab0e17dd9e024fd684d9070fd` (Cloudflare Pages and CI/Lint, Type-check & Build).

## Malformed URL: Vite versus a generic static fallback

Raw malformed path testing shows the 500 is not limited to Vite’s development server:

- Historical local dev endpoint request `GET http://127.0.0.1:5173/project/%E0` returned HTTP 500 with `URI malformed`.
- In the clean built copy, a historical local preview was started with `npm run preview -- --host 127.0.0.1 --port 4174 --strictPort`. Its root returned 200, but `GET http://127.0.0.1:4174/project/%E0` also returned HTTP 500 and the response contained `URI malformed`.
- A separate local `ThreadingHTTPServer` harness that served `dist/index.html` as a generic SPA fallback for unknown paths rendered the app’s `Page not found — ILIVIR3` page with H1 `404` for `GET http://127.0.0.1:4175/project/%E0`.
- The validly encoded route `/project/%25E0` reached the app and rendered the same 404 page.

This distinguishes Vite dev/preview path handling from an app-level 404 under a generic static SPA fallback. It does **not** establish how the production host handles this raw malformed URL; production/Cloudflare was not tested or changed.

## Baseline `npm audit` findings and reachability

The restored lockfile has 8 affected package entries: 7 moderate and 1 critical. They are all development dependencies and none is present in the built browser bundle. The audit reports five distinct GitHub advisories, propagated through two dev-tool dependency branches.

Affected package paths (lockfile versions shown):

1. `node_modules/@typescript-eslint/eslint-plugin@8.72.2` — moderate; through TypeScript-ESLint dependencies to nested `minimatch`.
2. `node_modules/@typescript-eslint/parser@8.72.2` — moderate; through `typescript-estree` to nested `minimatch`.
3. `node_modules/@typescript-eslint/type-utils@8.72.2` — moderate; through `typescript-estree`/`utils` to nested `minimatch`.
4. `node_modules/@typescript-eslint/typescript-estree@8.72.2` — moderate; directly through nested `minimatch`.
5. `node_modules/@typescript-eslint/utils@8.72.2` — moderate; through `typescript-estree` to nested `minimatch`.
6. `node_modules/cross-spawn@7.0.6` ← `eslint@9.39.5` — critical package entry; three advisories: [GHSA-ghv9-86vm-4v8m](https://github.com/advisories/GHSA-ghv9-86vm-4v8m), [GHSA-m6qr-m48x-3xhh](https://github.com/advisories/GHSA-m6qr-m48x-3xhh), and [GHSA-w3gc-668g-rf8f](https://github.com/advisories/GHSA-w3gc-668g-rf8f).
7. `node_modules/@typescript-eslint/typescript-estree/node_modules/minimatch@10.2.6` — moderate; [GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249) and [GHSA-c859-jr93-m5j4](https://github.com/advisories/GHSA-c859-jr93-m5j4).
8. `node_modules/typescript-eslint@8.72.2` — moderate; direct development dependency whose TypeScript-ESLint tree reaches the same nested `minimatch` advisories.

The five unique advisories are three Windows `cmd.exe`/batch-spawn issues in `cross-spawn` and two `minimatch` issues. The affected ranges include the locked versions; upstream fixes are `cross-spawn` 7.1.0/7.1.1 (depending on advisory) and `minimatch` 11.0.1/11.0.8. No version was changed here.

Reachability assessment: none of the eight package paths is reachable from the static browser client based on lockfile `dev` flags, source search, and the built-bundle check. No user-controlled command or glob-matching call exists in app source. `cross-spawn` is used by ESLint tooling; its relevant advisories are Windows-specific and require particular batch-file/argument conditions. The current CI runner is Ubuntu. The TypeScript-ESLint `minimatch` use is for optional `allowDefaultProject` patterns; this repository’s ESLint config does not enable `projectService` or `allowDefaultProject`. No exploitable project input flow was established, although malicious PR/config inputs remain a general dev-tooling concern. These are not findings of an exploitable browser-client path.

**Dependency deviation, disclosed:** an earlier `npm audit fix --package-lock-only` was mistakenly run and temporarily advanced TypeScript-ESLint/transitive lockfile versions. Those package-resolution changes were reverted to the branch-base lockfile. Current comparisons confirm that all dependency package versions, resolutions, and integrity values match the base commit; only the root `packages[""]` Node engine metadata differs. No further automatic audit fix was run.

## Branch, production, and remaining items

- Worktree: `/workspace/ILIVIR3-hub-editorial-atelier`
- Branch: `feat/ilivir3-editorial-atelier`
- Implementation commit: `e5f18574b45dee5f8333b7f9df09412879ed1eb6`
- Draft PR: [#1 — Reframe ILIVIR3 as a bilingual Editorial Atelier portfolio](https://github.com/ILIV007/ILIVIR3-hub/pull/1), targeting `main`.
- The separate `/workspace/ILIVIR3-hub` checkout remains clean on `main`; no production files, Cloudflare configuration, accounts, or secrets were changed. No deployment or merge occurred.
- Remaining items: obtain Eggino’s exact public source/demo; decide whether to address the 873.19 kB Three.js chunk warning; handle the baseline dev-tool audit advisories in a separately scoped dependency/security change; and verify malformed raw-URI behavior on the production host only if that later becomes in scope.

## Phase 1 baseline working-tree inventory

The files below are the Phase 1 feature-branch changes as recorded at the original handover; this is not a current inventory of follow-up assets or modifications.

**Workflow, project metadata, and public SEO:**

- `.github/workflows/ci.yml`
- `README.md`
- `index.html`
- `package.json`
- `package-lock.json`
- `public/og-image.svg`
- `public/site.webmanifest`
- `public/sitemap.xml`

**Application, routes, localization, and shared UI:**

- `src/App.tsx`
- `src/components/Seo.tsx`
- `src/components/layout/Footer.tsx`
- `src/components/layout/Navbar.tsx`
- `src/components/layout/ScrollProgress.tsx`
- `src/components/sections/AISystems.tsx`
- `src/components/sections/AtelierPoster.tsx`
- `src/components/sections/FeaturedProjects.tsx`
- `src/components/sections/Hero.tsx`
- `src/components/three/HeroScene.tsx`
- `src/components/ui/Button.tsx`
- `src/components/ui/badge-variants.ts`
- `src/components/projects/ProjectCard.tsx`
- `src/context/LangContext.tsx`
- `src/data/projects.ts`
- `src/data/socials.ts`
- `src/pages/About.tsx`
- `src/pages/Contact.tsx`
- `src/pages/Home.tsx`
- `src/pages/NotFound.tsx`
- `src/pages/ProjectDetails.tsx`
- `src/pages/Projects.tsx`
- `src/pages/Services.tsx`
- `src/styles/globals.css`
- `src/utils/routeMetadata.ts`

**Tests, media, documentation, and review captures:**

- `tests/route-metadata.test.mjs`
- `public/fonts/bricolage-grotesque-latin-ext.woff2`
- `public/fonts/bricolage-grotesque-latin.woff2`
- `public/images/portfolio/ivai-bot.jpg`
- `public/images/portfolio/prime-agent.webp`
- `public/images/portfolio/void-ads-popup.png`
- `docs/sources/2026-12-06-ilivir3-portfolio-sources.md`
- `docs/superpowers/plans/2026-12-06-ilivir3-editorial-atelier.md`
- `docs/handovers/2026-12-06-ilivir3-editorial-atelier.md`
- `.impeccable/review/home-en.png`
- `.impeccable/review/home-fa.png`
- `.impeccable/review/projects-en.png`
- `.impeccable/review/projects-fa.png`
- `.impeccable/review/impeccable-home/1440x1000-full.png`
- `.impeccable/review/impeccable-home/390x844-full.png`
- `.impeccable/review/impeccable-projects/1440x1000-full.png`
- `.impeccable/review/impeccable-projects/390x844-full.png`
- `.impeccable/review/second-review/home-en-desktop-1440x1000.png`
- `.impeccable/review/second-review/home-fa-mobile-390x844.png`
- `.impeccable/review/second-review/home-fa-mobile-full.png`
- `.impeccable/review/second-review/projects-fa-mobile-390-full.png`

## Phase 1 baseline PR and handover-only update — 2026-12-06

The feature branch is pushed and remains open as draft PR #1 against `main`, with `feat/ilivir3-editorial-atelier` as the head. The verified PR head before this handover-only follow-up was `0f6064d3503a9bcab0e17dd9e024fd684d9070fd`; the follow-up commit changes only this handover document. The feature worktree and the separate `main` checkout were clean after the original PR push. No merge or deployment was performed.

Historical Phase 1 verification in the feature worktree before the expanded catalogue and current UI follow-up; these results are not current acceptance evidence:

- `npm test` — 6 passed, 0 failed.
- `npm run lint`, `npm run typecheck`, `npm run build`, and `git diff --check` — all passed.
- The production build retains the known advisory: the Three.js vendor chunk is 873.19 kB, above Vite’s 700 kB warning threshold.
- Historical Phase 1 browser QA covered six routes and Persian mobile. Its 1440×1000 capture showed the hero at 820 px and Selected Work beginning at y=917; the Persian 390×844 capture had no horizontal overflow. These checks predate the current follow-up and do not establish its browser acceptance.
- The Phase 1 built preview returned HTTP 200 at the time. Its temporary endpoint is not recorded because it is historical and does not serve the current follow-up output.

No merge or deployment was performed. Cloudflare, production, and secrets were not changed.

---

**Agent: Billy**

## Follow-up scope resolution — expanded catalogue (2026-12-06)

Billy approved a complete organized catalogue from these 18 candidate repositories: `arkeen-serpent`, `Cv-website`, `Donate`, `ILIV007` (profile repo), `ILIVIR3-hub`, `IVAI-App`, `IVAI-bot`, `Lyra`, `MeridianFeed`, `pixellores`, `Prime-agent`, `Proxiv3`, `Smart-Alarm-IoT`, `Store-Management-SQL`, `TradeAgentIV`, `Void-ads`, `win-opt`, and `Zoom-SALK`. Each must be confirmed public and non-fork before it is used. Purpose summaries and live links must come from public README evidence/current URLs; if a README is blank, a verified public title and repository link may appear without a summary. No private repo content or invented descriptions may be used. Eggino remains pending verification. The full list belongs on Projects with data-driven detail pages; Home highlights remain selective, and `ILIV007` is the only personal identity in public copy.

Pino confirms the five Sity sites are not live yet. They remain completely excluded until Pino supplies exact successful Pages URLs plus a purpose-to-URL mapping. Sity source code, the separate Cloudflare account, deployment configuration, production, and any deployment action remain outside scope. No placeholders or prospective claims may be added.

At this earlier checkpoint, the updated plan and expanded source audit were still pending review. The initial Aino batch named here (`ivai-bot-promo.jpg`, `void-ads-promo.jpg`, and `prime-agent-promo.jpg`) was not integrated; it is superseded by the verified replacements documented below. No merge or deployment occurred.

## Tooling note during follow-up

The first Python Playwright smoke attempt could not launch because its default bundled Chromium executable is missing; `/usr/bin/chromium` is installed and the test harness must target that executable explicitly. Impeccable context loading did not run because its launcher was invoked with a Python interpreter; per the skill instruction it will not be retried, and project context will be read directly from existing files. No browser baseline should be treated as passed until a fresh browser run completes.

## Latest artwork direction — 2026-12-06

Billy's latest correction supersedes the earlier Aino-asset plan: retain the original tested `public/images/portfolio/prime-agent.webp`; do not use the newly generated Prime Agent crystal or earlier generic IVAI/Void artwork. The approved replacement IVAI Bot composition is based on its public Telegram profile image; the Void Ads composition is based on the official repository icon. Both are promotional art, not product screenshots. Their URLs, exact dimensions, byte sizes, and hashes are recorded in the source register. Keep the ILIVIR3 logo separate and unchanged. The corrected plan has passed internal review; the completed source audit and current implementation status are summarized below.

## Fresh preview and screenshot matrix — 2026-12-06

Billy requires a new preview built from the final updated production output; the old `4176` service returning HTTP 200 is not evidence that it serves the latest code. After the follow-up changes, run a fresh build, start a separate preview on a free port with the correct temporary host allowlist, leave older preview services untouched, and verify both local and forwarded HTTPS routes against the latest output. Capture Home, Projects, one project detail that exists in the final data, Services, About, and Contact in English desktop and Persian mobile (390px), plus a separate Persian 320px layout check. Record the exact preview URL and route/viewport coverage. Do not claim browser QA passed until the supported browser run actually passes.

## Historical pre-implementation checkpoint — 2026-12-06

The read-only catalogue audit is complete for all 18 approved repositories. Each repository was confirmed public, non-fork, unarchived, and on `main`; public README evidence and checked project-facing destinations (including HTTP result/title or why a link is not a demo) are recorded in the source register. No private content was accessed. The five Sity products remain excluded; Eggino remains name-only and pending verification.

The replacement media files are `public/images/portfolio/ivai-bot-promo.jpg` (2368×1776, 771,101 bytes, SHA-256 `547603cfe20849ab3b31dd02d5790765e3d9a04375b5b43212ab60694932e84b`) and `public/images/portfolio/void-ads-promo.jpg` (2368×1776, 637,077 bytes, SHA-256 `2db5ced3986a93cf2bf426fcb07c902d6338be1d98a787b765d665b68c11373f`). Their official source mappings and direct source checks are in the source register. The app data/UI has not yet been changed to use the replacement media or expanded catalogue.

Work remains on `feat/ilivir3-editorial-atelier` and draft PR #1. The next work is implementation, then a fresh build and separate preview, complete route/viewport browser QA, and updated handover. No merge, deployment, Cloudflare, production, or Sity change has occurred.

## Final follow-up acceptance — 2026-12-06

### Branch and release boundary

The reviewed implementation and 13 final captures were pushed as commit `b759b90920150d64f2fe7eda812c8a0c13362fbf` to `feat/ilivir3-editorial-atelier`, updating existing draft [PR #1](https://github.com/ILIV007/ILIVIR3-hub/pull/1). This plan/handover completion update is the subsequent documentation-only commit on the same branch. PR #1 targets `main` and remains open/draft. No merge, deployment, production, Cloudflare, or Sity changes occurred.

The catalogue contains the 18 approved public, non-fork repositories documented in the source register. Eggino remains name-only and pending verification; it has no project link, image, or invented summary. The public-copy scan for “Iliya” and “ایلیا” returned no matches in `src`, `index.html`, `public`, or `README.md`; `ILIV007` is the only personal identity used in public copy. The original Prime Agent artwork blob is unchanged (`873598f01e57029cf5b2714b9f4a4310cdc4db8e`). The ILIVIR3 mark remains a separate brand asset, not project artwork.

### Follow-up change inventory

The 39-file implementation-and-capture commit addresses the approved catalogue expansion, English-default bilingual RTL/mobile refinements, localized metadata and pending Eggino wording, verified promotional artwork, and self-hosted fonts. The package version remains `11.5.1`; this branch update is not a release or deployment.

**Application and tests:** `src/App.tsx`, `src/components/Seo.tsx`, `src/components/projects/ProjectCard.tsx`, `src/components/sections/AISystems.tsx`, `src/components/sections/FeaturedProjects.tsx`, `src/components/sections/Hero.tsx`, `src/data/projects.ts`, `src/pages/About.tsx`, `src/pages/ProjectDetails.tsx`, `src/pages/Projects.tsx`, `src/styles/globals.css`, `src/utils/projectSeo.ts`, and `tests/project-data.test.mjs`.

**Documentation and site metadata:** `README.md`, `index.html`, `public/sitemap.xml`, `docs/handovers/2026-12-06-ilivir3-editorial-atelier.md`, `docs/sources/2026-12-06-ilivir3-portfolio-sources.md`, `docs/sources/2026-12-06-typeface-sources.md`, and `docs/superpowers/plans/2026-12-06-ilivir3-editorial-atelier.md`.

**Fonts and approved imagery:** `public/fonts/OFL-BricolageGrotesque.txt`, `public/fonts/OFL-Vazirmatn.txt`, `public/fonts/vazirmatn-variable.woff2`, `public/images/portfolio/ilivir3-logo-web.webp`, `public/images/portfolio/ivai-bot-promo.jpg`, and `public/images/portfolio/void-ads-promo.jpg`.

**Review captures:** the 13 PNGs under `.impeccable/review/follow-up-acceptance/`, with exact English desktop, Persian mobile, and 320px filenames listed below.

### Final checks

- `npm test`: 13 passed, 0 failed, including the new bilingual Eggino route-SEO fallback regression test.
- After the final copy correction, `npm run lint`, `npx tsc --noEmit`, `git diff --check`, and `npx vite build` passed. The direct Vite build regenerated production output without invoking the project’s cleanup helper. Targeted Prettier checks of changed TypeScript/test files passed. The approved plan already failed Prettier at the branch base; it was not broadly reformatted.
- The build retains Vite's advisory that the Three.js vendor chunk is 873.19 kB (235.64 kB gzip), above the 700 kB warning threshold.
- `npm audit` exits 1: 8 development-dependency package entries, 7 moderate and 1 critical. No audit fix or dependency update was applied.
- Browser acceptance against the rebuilt preview: 56 route checks, 13 screenshots, all 18 verified project detail routes in English and Persian, and Eggino detail in both languages; zero overflow at 320, 360, 390, 430, 768, 1024, and 1440 px; no page errors, console errors, or failed requests. All 11 functional checks passed, including the corrected English Eggino pending-status copy, filters, contact/project links, mobile menu focus/escape behavior, language persistence, local fonts, reduced-motion/mobile 3D deferral, and WebGL poster fallback.
- A separate browser check confirmed Eggino's rendered `<meta name="description">` is English in English mode and Persian in Persian mode. The local unit regression test also evaluates the same metadata helper in both languages.
- After the final rebuild, local `/`, local `/project/eggino`, and the temporary forwarded preview root each returned HTTP 200. Those preview endpoints are sandbox-only, not stable public links; use the branch and its committed captures in [PR #1](https://github.com/ILIV007/ILIVIR3-hub/pull/1) for review.
- Impeccable's detector was run once on 12 changed UI files, using regex checks; parsed-page checks were skipped. It was not rerun. The screenshots were manually reviewed, including crops of Persian Projects after the missing-artwork-copy fix.
- The final full Ponytail review found no must-fix defects. Its one should-fix—English Projects text implying Eggino's source was verified—has been corrected and browser-asserted. The optional `pending` CSS class naming note remains deferred; it affects layout selectors only and does not mislabel sparse verified cards.

The fresh 13-capture matrix is under `.impeccable/review/follow-up-acceptance/`:

- English desktop 1440×1000: `home-en-desktop-1440x1000.png`, `projects-en-desktop-1440x1000.png`, `ivai-bot-en-desktop-1440x1000.png`, `services-en-desktop-1440x1000.png`, `about-en-desktop-1440x1000.png`, `contact-en-desktop-1440x1000.png`.
- Persian mobile 390×844: `home-fa-mobile-390x844.png`, `projects-fa-mobile-390x844.png`, `ivai-bot-fa-mobile-390x844.png`, `services-fa-mobile-390x844.png`, `about-fa-mobile-390x844.png`, `contact-fa-mobile-390x844.png`.
- Persian Home mobile 320×800: `home-fa-mobile-320x800.png`.

The generated `qa-results.json` was used for acceptance but is excluded from the PR because it contains sandbox-specific absolute paths; the verified route and screenshot counts are recorded here.

### Remaining items

1. Eggino needs an exact public source before any additional facts, media, or outbound actions can be added.
2. The large Three.js bundle warning and development-only audit advisories remain for a separately scoped performance/dependency change.
3. The pending-oriented CSS class names on verified image-less cards remain a non-blocking cleanup item.

**Agent: Billy**


## Sity portfolio follow-up acceptance — 2026-12-07

This is the current Sity status and supersedes earlier Sity-exclusion checkpoints above. Five verified Sity sites are now represented as site-only portfolio products. The original 18 repository-backed records are preserved; Eggino remains name-only and pending verification. The exact source evidence, authentic screenshot provenance, caveats, sizes, and hashes are in [`docs/sources/2026-12-06-ilivir3-portfolio-sources.md`](../sources/2026-12-06-ilivir3-portfolio-sources.md).

**Canonical site mappings:** [Launch](https://sity-launch.pages.dev/) (fictional launch-planning workspace); [Pulse](https://sity-pulse.pages.dev/) (synthetic analytics demo); [Atlas](https://sity-atlas.pages.dev/) (five sample visual field notes in an interactive gallery); [Learn](https://sity-learn.pages.dev/) (fictional sample learning library); [Flow](https://sity-flow.pages.dev/) (local-only guided request intake demo that sends nothing). Only these canonical URLs are used. Pulse's generated deployment-specific hostname still has a TLS handshake issue; its canonical Pages URL is the verified link. No Sity repository URL, source, account, deployment, or ownership claim was added or changed.

**Implementation and change inventory:** five bilingual project records were added to `src/data/projects.ts`; each has a canonical site URL, concise EN/FA copy, a locally stored authentic screenshot, descriptive EN/FA alt text and media notes, and a demo/sample caveat. The records have no repository URL. The Projects introduction, About copy, home/Projects route descriptions, default SEO description, and JSON-LD now distinguish 18 repository-linked projects from five Sity site entries and Eggino's pending state. README counts/categories, the source register, the approved plan, and this handover were updated. Offline regression tests assert the exact site-only mapping and local image assets. New image assets: `public/images/portfolio/sity-launch.webp`, `sity-pulse.webp`, `sity-atlas.webp`, `sity-learn.webp`, and `sity-flow.webp`.

**Fresh verification:**

- `npm test` — 14 passed, 0 failed. `npm run lint`, `npm run typecheck`, targeted Prettier checks for changed TypeScript/test files, `git diff --check`, and `npm run build` all passed.
- The build retains the existing Vite advisory for the Three.js vendor chunk: 873.19 kB (235.64 kB gzip), above the 700 kB threshold. No dependency update was made. The existing baseline record notes development-tool audit advisories; this Sity-only follow-up did not rerun or modify dependencies.
- A fresh Vite preview of the rebuilt output returned HTTP 200 on both local `http://127.0.0.1:4176/` and forwarded `https://4176-ide77yjn11wuyr9jm4mif-35fa7248.us2.manus.computer/`. The exact-host allowlist lived only in `/tmp/ilivir3-preview-config.mjs`; the endpoint and server are temporary sandbox review infrastructure, not a stable preview or deployment. No committed host or production configuration changed.
- Browser acceptance covered 37 checks: the Projects index plus all five Sity detail routes, English and Persian (`lang`/`dir`), and 320, 390, and 1440 px widths. It checked exact canonical outbound links, local image loading, localized alt text/captions and demo caveats, and actual Projects-card navigation. There were 0 page errors, 0 console errors, 0 failed requests, and no horizontal overflow.
- A further 8 browser checks confirmed the home and Projects meta/JSON-LD descriptions include the Sity entries and that About presents the updated English/Persian framing at 320, 390, and 1440 px without overflow; there were 0 page or console errors.
- The final Impeccable detector output was `[]`. The full Ponytail review initially caught the About/SEO catalogue-framing mismatch; the copy was corrected and rechecked in the rebuilt preview. A subsequent full review found only that the handover needed this current Sity acceptance record, which is now added.

**Release boundary and open items:** work remains on `feat/ilivir3-editorial-atelier` and the existing open/draft [PR #1](https://github.com/ILIV007/ILIVIR3-hub/pull/1). The current changes are intended only for that branch/PR. No merge or ILIVIR3 production deployment occurred; production, Cloudflare, and the separate Sity repository/account/deployments are unchanged. Eggino still needs an exact public source before details, images, or outbound actions can be added. The 873.19 kB Three.js warning and previously recorded development-only audit advisories remain separate future work.

**Agent: Billy**


### Branch update after Sity acceptance — 2026-12-07

The reviewed Sity implementation and acceptance files were committed as `cd49e32355618b54d0aa27d520b5590e7bd1e3ba` (`feat(portfolio): add five Sity site entries`) and pushed to `feat/ilivir3-editorial-atelier`. Existing [PR #1](https://github.com/ILIV007/ILIVIR3-hub/pull/1) remains open and draft, targeting `main`. The acceptance record is included in the subsequent handover update on the same branch. No merge or deployment was performed.
