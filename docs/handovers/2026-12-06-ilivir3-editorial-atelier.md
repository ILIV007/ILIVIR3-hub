# ILIVIR3 Editorial Atelier — Phase 1 Handover

## Status at a glance

The bilingual portfolio implementation is ready for review on the pushed feature branch. It covers Home, Projects, Project Details, Services, About, and Contact; showcases Eggino, IVAI Bot, Void Ads, and Prime Agent; and keeps production unchanged. The current built preview is [available here](https://4176-ide77yjn11wuyr9jm4mif-35fa7248.us2.manus.computer).

The final read-only code review found no remaining correctness, security, or data-loss findings. Its only required item was this handover document. The branch is pushed and open as draft [PR #1](https://github.com/ILIV007/ILIVIR3-hub/pull/1) against `main`; the PR includes this handover-only follow-up on top of the previously verified feature head `0f6064d3503a9bcab0e17dd9e024fd684d9070fd`. No merge or deployment has occurred.

## Preview and screenshots

- Current built preview (verified HTTP 200): https://4176-ide77yjn11wuyr9jm4mif-35fa7248.us2.manus.computer
- Historical local development endpoint (not the current preview): `http://127.0.0.1:5173/`.
- The local endpoint was checked during earlier development. The final built-preview forwarding sweep returned HTTP 200 for all 10 route variants, with expected titles, canonical URLs, and `og:url` values; no browser page errors or failed requests were recorded.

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

## Showcase links and verification

- **IVAI Bot:** [repository](https://github.com/ILIV007/IVAI-bot) · [public Telegram bot page](https://t.me/IVAI_Llm_bot)
- **Void Ads:** [repository](https://github.com/ILIV007/Void-ads) · [public site](https://iliv007.github.io/Void-ads/)
- **Prime Agent:** [repository](https://github.com/ILIV007/Prime-agent) · [public site](https://iliv007.github.io/Prime-agent/)
- **Instagram:** [https://www.instagram.com/6lue_kn1gh7/](https://www.instagram.com/6lue_kn1gh7/) (plain social link only; no statement about who manages it)
- **Eggino:** not verified. Public repository search returned no matching repository, and no exact public source, description, or demo has been confirmed. It appears by name only with “Details pending verification”; there is no project claim, image, or outbound action. Billy needs to supply an exact public project reference before the entry can be completed.

The source register is [`docs/sources/2026-12-06-ilivir3-portfolio-sources.md`](../sources/2026-12-06-ilivir3-portfolio-sources.md).

## Verification results

The clean temporary copy was `/tmp/ilivir3-verify.ch2nth`, installed from the restored baseline lockfile. The latest `src/App.tsx` and CI workflow were copied into it before verification. Commands and results:

- `npx prettier --check .github/workflows/ci.yml` — exit 0; formatting passed.
- `npm run test:route-metadata` — 3 passed, 0 failed. The tests cover valid single decoding, malformed `%E0` slug rejection, and root/trailing-slash normalization. The test imports the real TypeScript helper through Vite SSR.
- `npm run lint` — exit 0.
- `npm run typecheck` — exit 0.
- `npm run build` — exit 0. Vite still warns that the Three.js vendor chunk is 873.19 kB (235.64 kB gzip), above its 700 kB advisory threshold.
- `git diff --check` — clean.
- `npm audit --json` — exit 1: 8 affected package entries (7 moderate, 1 critical). All entries are development dependencies; no audit fix was applied.

The final browser sweep checked `/`, `/projects`, `/projects/`, `/project/eggino`, `/project/ivai-bot/`, `/project/void-ads`, `/project/prime-agent`, `/services`, `/about`, and `/contact`. All returned 200 and the expected title/canonical/OG metadata. `/sitemap.xml`, `/site.webmanifest`, and `/og-image.svg` also returned 200. The sweep recorded zero page errors and zero failed requests.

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

## Complete working-tree file inventory

The files below are the exact feature-branch changes plus this handover; grouped by purpose for readability.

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

## Final PR and handover-only update — 2026-12-06

The feature branch is pushed and remains open as draft PR #1 against `main`, with `feat/ilivir3-editorial-atelier` as the head. The verified PR head before this handover-only follow-up was `0f6064d3503a9bcab0e17dd9e024fd684d9070fd`; the follow-up commit changes only this handover document. The feature worktree and the separate `main` checkout were clean after the original PR push. No merge or deployment was performed.

Fresh verification in the feature worktree immediately before committing:

- `npm test` — 6 passed, 0 failed.
- `npm run lint`, `npm run typecheck`, `npm run build`, and `git diff --check` — all passed.
- The production build retains the known advisory: the Three.js vendor chunk is 873.19 kB, above Vite’s 700 kB warning threshold.
- Browser QA covered the six routes and Persian mobile. The latest desktop-only hero spacing sets the hero to 820 px at widths of at least 1041 px; in the 1440×1000 review, Selected Work begins at y=917 and the 3D artwork remains visible. The 1040 px breakpoint is unchanged, and the Persian 390×844 mobile screenshot remained pixel-identical with no horizontal overflow.
- The current built preview returned HTTP 200 at `https://4176-ide77yjn11wuyr9jm4mif-35fa7248.us2.manus.computer`.

No merge or deployment was performed. Cloudflare, production, and secrets were not changed.

---

**Agent: Billy**
