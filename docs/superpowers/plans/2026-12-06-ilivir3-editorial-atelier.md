# ILIVIR3 Editorial Atelier Implementation Plan

> **For agentic workers:** Execute this approved plan in the isolated worktree on `feat/ilivir3-editorial-atelier`. Billy approved the UI implementation and Aino finalized the visual direction; do not re-open routine design decisions.

**Goal:** Turn the existing ILIVIR3 site into one clear bilingual portfolio experience across Home, a complete verified public-project catalogue, Project Details, Services, About, and Contact, with a visible collaboration path and production left unchanged.

**Architecture:** Preserve React 19, TypeScript, Vite, React Router, Tailwind v4, Motion, and React Three Fiber. Use one complete evidence-backed public/non-fork project dataset as the source for the full Projects index and data-driven detail routes, with a separate small Home-highlight selection. Keep all content, navigation, links, and actions in HTML; use verified authentic media only where appropriate, label the source-grounded IVAI/Void promotional compositions accurately (not as product screenshots), and keep Eggino text-only and pending. Keep the custom procedural Three.js hero artwork deferred until after primary content and gated off on mobile/reduced motion.

**Tech Stack:** React 19, TypeScript, Vite, React Router, Tailwind CSS v4, Motion, React Three Fiber/Three.js.

**Spec:** Billy’s approved Phase 1 handoff and Aino’s final art direction in the Cue conversation (2026-12-06).

## Global Constraints

- Visual direction is Editorial Atelier: retain/refine navy, teal, and purple; enlarge type, add breathing room, and reduce glow effects.
- English is the primary and first-visit default language for visible copy, page titles, and base metadata; Persian remains available as a translated option with RTL support.
- The six routes form one consistent EN/FA experience: `/`, `/projects`, `/project/:slug`, `/services`, `/about`, and `/contact`.
- Keep navigation, headings, project information, and CTAs as semantic HTML; set page language and direction for English/Persian.
- Use only verified facts and public links; exclude private AI Admin, Sity, stale claims, and Coming Soon Lab. Eggino may appear by name only with a clear pending-verification state and no unverified claims or external actions.
- Optional project attribution is supported by `ownership?: "solo" | "shared"` and `contributors?: { name: string; role?: string }[]`; leave both unset for current entries until confirmed, never use placeholder or inferred people/roles, and do not add team-management UI.
- Project cards use only source-grounded media. Use `ivai-bot-promo.jpg` based on the public IVAI Telegram profile art and `void-ads-promo.jpg` based on Void Ads' official `src/icons/icon512.png`; describe both as promotional compositions, not product screenshots. Keep the original tested `prime-agent.webp`; do not use the generated crystal or Aino's earlier generic IVAI/Void artwork. Eggino has no image until a public source is verified.
- The hero’s custom ILIVIR3-related 3D artwork uses original procedural geometry, not a stock model; defer its code chunk until after the first content has rendered and idle time is available.
- Keep a lightweight artwork poster visible on mobile, reduced motion, unsupported WebGL, and render/context failure.
- Preserve existing working architecture and the carried targeted lockfile update; do not perform broad dependency updates or `npm audit fix`.
- Do not change Cloudflare, hosting, accounts, secrets, production, or Sity; do not merge or deploy.
- Prepare a draft PR only if the existing GitHub authentication is safely available; otherwise leave the branch local and report the blocker.

## Review Focus

- At narrow widths, EN and FA layouts must keep the primary action, navigation, and image captions readable without horizontal overflow.
- A first-time visitor with an English or Persian browser locale must see the English default; a previously saved language choice remains usable and updates document `lang`/`dir` correctly.
- Reduced-motion and mobile conditions must prevent loading the 3D chunk while leaving the poster and all content visible.
- Failed WebGL initialization or context loss must not cover or remove the static artwork poster.
- Project details must resolve only public, non-fork slugs verified from the approved allowlist; private, fork, unavailable, stale, or Sity records must not be reachable through the public listing or detail route.
- Every external link must match a verified public source/demo, open safely where applicable, and have an accessible name; conceptual artwork must be labeled and have descriptive alt text.

---

### Task 1: Evidence-backed public portfolio data and media

**Files:**
- Modify: `src/data/projects.ts`
- Integrate the verified `public/images/portfolio/ivai-bot-promo.jpg` and `void-ads-promo.jpg`; keep `prime-agent.webp` as tested and do not integrate the generated crystal or earlier generic IVAI/Void artwork.
- Use the confirmed `public/images/portfolio/ilivir3-logo-web.webp` only on brand surfaces; retain the existing `ILIVIR3` text wordmark and keep the logo separate from project artwork.

**Interfaces:**
- Produces: a typed full catalogue from Billy’s 18 approved repository candidates after public/non-fork verification, plus Eggino in its existing name-only pending state. Summaries, categories, tags, images, and live-site links are optional and included only when supported by a public README or current public destination. Home highlights remain a separate, selective subset.
- Maintains the existing project lookup helpers used by listing, home, and detail routes.
- [x] **Step 1: Verify the approved public repository candidates** and their READMEs/current public destinations as documented in `docs/sources/2026-12-06-ilivir3-portfolio-sources.md`. All 18 candidates were confirmed public, non-fork, unarchived, and on `main`; README evidence and checked destination results are recorded there. No private content was accessed. Eggino remains name-only and pending verification.
- [x] **Step 2: Use source-grounded project visuals.** Integrate `ivai-bot-promo.jpg` from the public Telegram profile art and `void-ads-promo.jpg` from the official Void Ads `src/icons/icon512.png`; label each as a promotional composition, not a product screenshot, and remove the old Void popup-specific alt/media note. Keep the original tested Prime Agent image; do not use the new crystal or generic IVAI/Void artwork. Verify dimensions, provenance, and delivery size; keep the brand logo separate from project art.
- [x] **Step 3: Expand the data-driven catalogue** to every approved candidate verified as public and non-fork, with one stable slug per repository. Keep only evidence-backed descriptions, categories, tags, site/demo links, and media. Keep a small explicit Home-highlight selection separate from the full Projects index; preserve the pending Eggino state.

### Task 2: Shared editorial system, navigation, and home

**Files:**
- Modify: `src/components/layout/Navbar.tsx`
- Modify: `src/components/layout/Footer.tsx`
- Modify: `src/components/sections/Hero.tsx`
- Modify: `src/components/sections/FeaturedProjects.tsx`
- Create: `src/components/sections/AtelierPoster.tsx`
- Modify: `src/components/three/HeroScene.tsx`
- Modify: `src/styles/globals.css`

**Interfaces:**
- Consumes: `projects`, existing `useLang`, and existing `usePrefersReducedMotion` hook.
- Produces: shared bilingual navigation/footer and a home page with a first-screen collaboration CTA, selected work, and a static poster that can sit under a deferred custom 3D scene.

- [x] **Step 1: Update the primary navigation** to Home, Projects, Services, About, Contact; keep active state, accessible mobile menu, Escape-to-close, route-change close, and visible keyboard focus.
- [x] **Step 2: Rework the home hero** with factual studio copy, larger type, clear mailto collaboration CTA, a Projects action, and the static custom artwork poster.
- [x] **Step 3: Replace the existing generic hero scene with procedural Three.js artwork** in `src/components/three/HeroScene.tsx`, built from original geometry and the approved palette; dynamically load it only on desktop, when visible, after idle, and when reduced motion is off. Keep the poster behind it and report WebGL context loss so the canvas unmounts.
- [x] **Step 4: Rebuild selected work cards** as an editorial composition with accurate media captions, links to internal details, and only verified repository, site, or Telegram-bot actions; Eggino has no external action.
- [x] **Step 5: Refine shared color/type/spacing/focus/reduced-motion tokens** while preserving navy/teal/purple and removing gratuitous glow or animation.

### Task 3: Six-route content and page metadata

**Files:**
- Modify: `src/App.tsx`
- Modify: `src/pages/Home.tsx`
- Modify: `src/pages/Projects.tsx`
- Modify: `src/pages/ProjectDetails.tsx`
- Create: `src/pages/Services.tsx`
- Create: `src/pages/About.tsx`
- Create: `src/pages/Contact.tsx`
- Modify: `src/components/sections/Contact.tsx` only if shared contact content needs a reusable refactor
- Modify: `src/components/Seo.tsx` and `index.html` only as needed for route-specific metadata

**Interfaces:**
- Consumes: the curated `projects` dataset, existing `contactEmail` and verified public social links, shared navigation/footer, and localization context.
- Produces: consistent route-level content and metadata for `/`, `/projects`, `/project/:slug`, `/services`, `/about`, and `/contact`; the old `/lab` route is removed from navigation and route definitions.

- [x] **Step 1: Compose Home** from the hero, a small selective set of verified project highlights (with Eggino visibly pending only if deliberately retained), a concise collaboration invitation, and contact action; the full repository catalogue belongs on Projects. Remove stale feed/timeline/donation/duplicate system sections from the public home composition without deleting unrelated source files.
- [x] **Step 2: Make English the primary/default UI language**, retain Persian as an optional translation, and ensure first-visit initialization defaults to English regardless of browser locale while preserving an explicitly saved language choice.
- [x] **Step 3: Make Projects and Project Details use only the curated dataset**, show accurate media notes and alt text, provide working breadcrumbs/related links, retain verified repository/site/bot actions, and make Eggino's pending status explicit without outbound actions.
- [x] **Step 4: Add Services as a clear “ways to collaborate” page**, describing only evidenced capability areas without inventing client history, guarantees, pricing, or availability.
- [x] **Step 5: Add About as a concise factual profile of ILIVIR3/ILIV007** with no unsupported audience or timeline claims.
- [x] **Step 6: Add Contact as a dedicated route** using the existing public email/social destinations and a plain HTML mailto action.
- [x] **Step 7: Add English-based route metadata and update the document’s site title/description**; check canonical/share paths and ensure no removed Lab or stale project claims remain public.

### Task 4: Local preview, QA, and handoff

**Files:**
- Keep: inherited `package-lock.json` targeted security update; do not add dependencies unless a concrete blocking need is reviewed first.
- Update: `docs/handovers/2026-12-06-ilivir3-editorial-atelier.md` after the expanded source, asset, and QA gates pass; label earlier checks as Phase 1 baseline evidence.
- Create: English desktop and Persian 390px mobile review captures for all six routes, plus a Persian 320px responsive-check capture, under `.impeccable/review/`

- [x] **Step 1: Review the inherited lockfile change and Node engine compatibility**; do not broaden dependency updates or run automatic audit fixes.
- [x] **Step 2: Run** `npm run lint`, `npm run typecheck`, `npm run build`, and `npm audit`; record exact exit status and any remaining advisories.
- [x] **Step 3: Build and run a fresh local browser preview** from the updated production output on a free port with the correct temporary host allowlist; leave older preview services untouched. Verify local and forwarded HTTPS routes serve the latest output, then check all six routes and every verified `/project/:slug` in EN/FA RTL; verify route links, contact paths, filters/details, accessibility, no overflow, console/network failures, reduced motion, menu behavior, and WebGL failure fallback.
- [x] **Step 4: Capture and inspect review screenshots** for Home, Projects, one verified project detail, Services, About, and Contact in English desktop and Persian mobile at 390px, plus a separate Persian 320px layout check. Record exact URLs and route/viewport coverage; run the Impeccable detector once on changed UI files.
- [x] **Step 5: Review the complete diff and public route/link inventory**; commit only on the isolated feature branch and prepare a draft PR only if safe existing GitHub authentication is available. Do not merge or deploy.
- [x] **Step 6: Update the handover** with exact changed files, rationale, branch/commit state, fresh tests, preview URL, screenshot paths, PR status, production status, and open review items; distinguish historical Phase 1 baseline evidence from follow-up acceptance evidence and sign `Agent: Billy`.


## Scope Update — 2026-12-06 (Billy)

This addendum supersedes the earlier three-item inventory in Task 1 and any copy that names TradeAgent IV or Arkeen Serpent as current Home showcase examples. The current selective Home showcase candidates are **Eggino**, **IVAI Bot**, **Void Ads**, and **Prime Agent**; they are not the full Projects catalogue. Verified exact destinations and evidence are recorded in `docs/sources/2026-12-06-ilivir3-portfolio-sources.md`: IVAI Bot repository `https://github.com/ILIV007/IVAI-bot` and bot `https://t.me/IVAI_Llm_bot`; Void Ads repository `https://github.com/ILIV007/Void-ads` and site `https://iliv007.github.io/Void-ads/`; Prime Agent repository `https://github.com/ILIV007/Prime-agent` and site `https://iliv007.github.io/Prime-agent/`. **Eggino remains unverified**: no public link or project facts may be invented, so the local preview must mark details pending and omit external actions until a source is supplied. Add the supplied Instagram profile URL `https://www.instagram.com/6lue_kn1gh7/` as a plain social link only; do not say who manages it.

Billy also approved a verified temporary sandbox preview for review. Bind the Vite server to `0.0.0.0` on a free port, verify both `localhost` and the provided sandbox forwarding URL, keep the service running, and capture home and project-page screenshots in English plus Persian RTL where feasible. Do not deploy to, modify, or configure Cloudflare or production.


## Follow-up Refinement Scope — 2026-12-06

This approved follow-up keeps the existing Editorial Atelier identity, React/Vite architecture, English default, public facts, project/contact destinations, and current production state. It does not change dependencies, deployment, or merge status.

**Approved type system:** Bricolage Grotesque for English; Vazirmatn for Persian/Arabic glyphs, with Bricolage as the Latin-script fallback inside Persian pages. Self-host only the required WOFF2 subsets, use `font-display: swap`, and document official upstream sources plus SIL Open Font License 1.1. Use a small set of purpose-named text roles; do not carry English tracking/line-height into Persian display text.

**Implementation work:**

1. Remove “Iliya/ایلیا” from all public site copy and use only `ILIV007` for the portfolio attribution; preserve the `ILIVIR3` wordmark, verified facts, and contact paths.
2. Improve Persian RTL typography and directional layout using logical CSS properties, readable Persian leading, balanced headings, and explicit LTR treatment for email/Latin brand text.
3. Rebuild the mobile composition at 320–600px, including navigation, hero artwork, actions, project filters/cards, contact rows, and footer. Verify 320, 360, 390, and 430px widths as well as tablet and desktop.
4. Integrate only the source-grounded IVAI Bot Telegram-profile and Void Ads official-icon compositions; update alt/media notes to identify them as promotional art rather than screenshots. Keep the original tested Prime Agent image and do not use the new crystal or generic IVAI/Void artwork. Keep the logo on brand surfaces only; Eggino stays name-only and pending verification.
5. Run the existing tests, lint, typecheck, build, formatting check on changed files, full route/viewport browser QA, and capture fresh English desktop plus Persian mobile review images.
6. Update this plan and the handover with changed files, evidence, PR/branch state, preview URL, screenshot paths, and unresolved handoffs. Push follow-up commit(s) only to the existing draft PR branch; never merge or deploy.


**Acceptance checks:** no public source/build copy contains “Iliya” or “ایلیا”; English remains the first-visit language and contact links remain unchanged; the document language/direction remains correct after switching; no horizontal overflow at 320px in either language; mobile controls remain comfortably tappable; the approved typefaces load locally with their declared licenses; no unverified Eggino details or images appear; the original tested Prime Agent image is retained and the new crystal is not integrated; IVAI/Void visuals are official-source-grounded or replaced by typographic fallbacks; no generic IVAI/Void artwork appears; and the ILIVIR3 logo appears only on brand surfaces, never on project art.


## Scope Resolution — Complete Public Catalogue (2026-12-06)

Billy approved an expanded catalogue from these 18 repository candidates: `arkeen-serpent`, `Cv-website`, `Donate`, `ILIV007` (profile repository), `ILIVIR3-hub`, `IVAI-App`, `IVAI-bot`, `Lyra`, `MeridianFeed`, `pixellores`, `Prime-agent`, `Proxiv3`, `Smart-Alarm-IoT`, `Store-Management-SQL`, `TradeAgentIV`, `Void-ads`, `win-opt`, and `Zoom-SALK`. Verify each candidate’s public status and fork flag before use. If a candidate is private, unavailable, or a fork, do not inspect or add it; report the public-check result. Do not add repositories outside this approved list by inference.

For each public, non-fork candidate, inspect its public README and any current live URLs linked from that README. Record the exact repository URL, source availability, README evidence, purpose summary only where stated, and each live URL’s HTTP/content result in `docs/sources/2026-12-06-ilivir3-portfolio-sources.md`. A blank or non-descriptive README is not a blocker to a title and repository link, but it is a blocker to a purpose summary. Never infer a product, category, feature, audience, or claim from a repository name alone. Do not access private repositories or use authenticated/private data.

**Data model and routes:** keep the existing single `projects` data source and dynamic `/project/:slug` detail route; do not create 18 bespoke page components. A verified repository entry must have a stable slug, public title, repository URL, and verified source status. Description/short description (both languages), category, tags, image, and live/demo URL are optional evidence-backed fields. Make every card/detail layout handle absent summaries/media cleanly. Keep a small explicit Home-featured selection separate from the full Projects index; keep category filters only where evidence-backed categories make them useful. Eggino remains name-only, pending verification, with no fabricated description, image, repository, or external action. Use `ILIV007` as the only personal identity in public copy.

**Sity gate:** exclude all five Sity products for now. Pino confirms they are not live; add them only after Pino supplies exact successful Pages URLs and a purpose-to-URL mapping. Until then, do not add Sity names, assets, placeholder links, or claims to the catalogue. Sity source code, its separate Cloudflare account, and deployment configuration remain outside this repository/task. Do not deploy or change Cloudflare/production.

**Implementation sequence and tests:** the plan is approved and the read-only audit/source-register updates are complete. Expand the optional dataset fields and existing data-driven cards/details next. Add offline tests for unique slugs/repositories, verified-entry requirements, pending Eggino restrictions, optional-field rendering/filters, and the curated Home subset; do not make CI depend on live GitHub/network calls. Browser QA must visit every verified `/project/:slug` route and the full `/projects` index in both languages, test list/filter/navigation behavior and contact paths, and recheck 320/360/390/430px plus tablet/desktop widths with no overflow. The approved typography/RTL/mobile/name fixes remain in scope and can proceed independently of Sity; no merge, production deployment, or dependency expansion is authorized.


## Follow-up Delivery Record — 2026-12-06

All 21 checklist steps are complete. The 39-file implementation-and-capture commit `b759b90920150d64f2fe7eda812c8a0c13362fbf` was pushed only to `feat/ilivir3-editorial-atelier`; the plan and handover completion record is the subsequent documentation-only commit on that same branch. Existing PR #1 targets `main` and remains open/draft. Package version remains `11.5.1`; no merge, deployment, production, Cloudflare, or Sity changes occurred.

Final verification: `npm test` passed 13/13; lint, direct TypeScript checking, `git diff --check`, targeted Prettier checks, and the Vite production build passed. Browser acceptance passed 56 route checks and 11 functional checks, captured 13 review PNGs, and found no overflow at 320–1440px across the tested widths or page, console, and request failures. The Vite advisory for the 873.19 kB Three.js chunk remains. `npm audit` still reports eight development-dependency package entries (seven moderate, one critical), with no dependency fix applied.

Open handoffs: Eggino needs an exact public source before adding facts/media/actions; the large Three.js chunk and development-tool advisories remain separate future work; the optional pending-oriented CSS class names remain a non-blocking cleanup note. The detailed capture paths and change inventory are in `docs/handovers/2026-12-06-ilivir3-editorial-atelier.md`.


## Sity Portfolio Follow-up — 2026-12-07

This addendum supersedes only the earlier Sity exclusion gate, now that Pino supplied exact canonical Pages URLs and purpose mappings and each canonical URL returned HTTP 200. Preserve the existing 18 verified repository entries and Eggino's pending-verification state. Add five site-only Sity portfolio entries; do not add or expose Sity repository URLs, source code, account details, deployment configuration, or ownership/contributor claims. Do not alter the separate Sity repository, Cloudflare account, or deployments. Do not merge PR #1 or deploy ILIVIR3.

**Verified Sity mappings:**

- Launch — `https://sity-launch.pages.dev/` — fictional SaaS product landing page and launch-planning demo; its live page says the board is illustrative and its content is invented for the demo.
- Pulse — `https://sity-pulse.pages.dev/` — analytics dashboard displaying synthetic event and activation/retention data. Use only the canonical project URL; the deployment-specific generated hostname has a TLS handshake issue.
- Atlas — `https://sity-atlas.pages.dev/` — interactive spatial gallery of five sample visual field notes.
- Learn — `https://sity-learn.pages.dev/` — editorial learning library with fictional sample essays, field notes, and courses.
- Flow — `https://sity-flow.pages.dev/` — guided service-request intake demo; the live page states entries stay in the current tab and are not sent.

**Implementation plan:**

1. Capture authentic first-viewport screenshots from each canonical live site, optimize them locally for the portfolio, and record source URL, capture format/dimensions, and file hashes in the portfolio source register. Do not substitute generated artwork or screenshots of the Pages control plane.
2. Add five stable, bilingual Sity records to `src/data/projects.ts` with concise copy that preserves the demo/sample/synthetic/local-only caveats, exact site links, descriptive EN/FA alt text and media notes, and no repository URLs. Keep the existing 18 records unchanged and Eggino pending.
3. Clarify in data comments and tests that `verified` can mean an evidenced public repository or a verified live site. Preserve the 18-repository allowlist check; add offline assertions for the five exact Sity URLs, screenshot assets, short descriptions, and the site-only/no-repository constraint. Keep tests independent of live network access.
4. Update the portfolio intro and README counts/categories where needed, then update the source register and this plan with the verified mapping and follow-up outcome.
5. Run tests, lint, typecheck, build, changed-file formatting and Impeccable detection. Run a fresh local/temporary preview and test the full Projects page, each Sity detail route in English and Persian, image loads, external destinations, and representative mobile/desktop widths. Record temporary preview URLs as ephemeral only.
6. Apply a full Ponytail review to the changed code and verify the final diff. Commit and push only to `feat/ilivir3-editorial-atelier` / existing draft PR #1 if checks pass. Never merge, deploy, or modify Sity's repository/account/deployment.


## Sity Portfolio Follow-up Delivery Record — 2026-12-07

All six Sity follow-up implementation and acceptance steps are complete.

- [x] Captured authentic first-viewport screenshots from the five canonical live Pages sites, optimized them as local WebP portfolio assets, and recorded provenance, dimensions, file sizes, and hashes in the source register.
- [x] Added five bilingual site-only records with canonical links, evidence-based English/Persian descriptions, accessible image text, and explicit fictional/sample/synthetic/local-only caveats; preserved the 18 repository-backed records and pending Eggino.
- [x] Extended offline data tests for the exact five URLs, local screenshots, bilingual card copy, category membership, and absence of repository links on the Sity records.
- [x] Updated Projects, About, route SEO descriptions, default metadata, and JSON-LD so they describe the repository-backed catalogue and Sity site entries consistently; updated README and source register.
- [x] Rebuilt and checked the temporary local/forwarded preview, browser routes, images, links, language states, and responsive widths; ran Impeccable detection and a full Ponytail review. Exact results are recorded in `docs/handovers/2026-12-06-ilivir3-editorial-atelier.md`.
- [x] Updated this plan and the handover with the current Sity evidence and follow-up acceptance. Changes remain limited to the existing feature branch and draft PR #1; no merge, deployment, production, Cloudflare, or Sity source/account changes are in scope.

The fresh acceptance run passed `npm test` (14/14), lint, typecheck, targeted Prettier checks, `git diff --check`, and the production build. Vite retains its existing Three.js chunk-size advisory at 873.19 kB. The final Impeccable detector returned an empty finding list. Open items remain Eggino source verification and the previously recorded bundle-size/development-tool advisory follow-ups; no dependency change was made here.


### Branch status after acceptance — 2026-12-07

The Sity implementation and acceptance files were committed as `cd49e32355618b54d0aa27d520b5590e7bd1e3ba` (`feat(portfolio): add five Sity site entries`) and pushed to `feat/ilivir3-editorial-atelier`. Existing draft PR #1 remains open against `main`; its state and the exact acceptance evidence are recorded in the handover. No merge, production deployment, Cloudflare change, or Sity repository/account change occurred.
