# ILIVIR3 Editorial Atelier Implementation Plan

> **For agentic workers:** Execute this approved plan in the isolated worktree on `feat/ilivir3-editorial-atelier`. Billy approved the UI implementation and Aino finalized the visual direction; do not re-open routine design decisions.

**Goal:** Turn the existing ILIVIR3 site into one clear bilingual portfolio experience across Home, Projects, Project Details, Services, About, and Contact, with a visible collaboration path and production left unchanged.

**Architecture:** Preserve React 19, TypeScript, Vite, React Router, Tailwind v4, Motion, and React Three Fiber. Use a small evidence-backed project dataset as the only source for the home, archive, and detail routes. Keep all content, navigation, links, and actions in HTML; use authentic public project media where verified, a clearly labeled conceptual illustration for Prime Agent, and a text-only pending state for Eggino. Keep the custom procedural Three.js hero artwork deferred until after primary content and gated off on mobile/reduced motion.

**Tech Stack:** React 19, TypeScript, Vite, React Router, Tailwind CSS v4, Motion, React Three Fiber/Three.js.

**Spec:** Billy’s approved Phase 1 handoff and Aino’s final art direction in the Cue conversation (2026-12-06).

## Global Constraints

- Visual direction is Editorial Atelier: retain/refine navy, teal, and purple; enlarge type, add breathing room, and reduce glow effects.
- English is the primary and first-visit default language for visible copy, page titles, and base metadata; Persian remains available as a translated option with RTL support.
- The six routes form one consistent EN/FA experience: `/`, `/projects`, `/project/:slug`, `/services`, `/about`, and `/contact`.
- Keep navigation, headings, project information, and CTAs as semantic HTML; set page language and direction for English/Persian.
- Use only verified facts and public links; exclude private AI Admin, Sity, stale claims, and Coming Soon Lab. Eggino may appear by name only with a clear pending-verification state and no unverified claims or external actions.
- Optional project attribution is supported by `ownership?: "solo" | "shared"` and `contributors?: { name: string; role?: string }[]`; leave both unset for current entries until confirmed, never use placeholder or inferred people/roles, and do not add team-management UI.
- Project cards use authentic public media where available or a clearly labeled conceptual illustration; never use fake product screenshots. Eggino has no image until a public source is verified.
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
- Project details must resolve only the curated public project slugs; private/stale records must not be reachable through the public listing or detail route.
- Every external link must match a verified public source/demo, open safely where applicable, and have an accessible name; conceptual artwork must be labeled and have descriptive alt text.

---

### Task 1: Evidence-backed public portfolio data and media

**Files:**
- Modify: `src/data/projects.ts`
- Create: `public/images/portfolio/ivai-bot.jpg` from the public Telegram bot-page image
- Create: `public/images/portfolio/void-ads-popup.png` from the public Void Ads repository
- Keep: `public/images/portfolio/prime-agent.webp` as labeled conceptual art

**Interfaces:**
- Produces: a typed `projects` list containing Eggino, IVAI Bot, Void Ads, and Prime Agent, all with bilingual copy. Three entries have verified public sources; Eggino is text-only and explicitly pending verification with no external actions.
- Maintains the existing project lookup helpers used by listing, home, and detail routes.

- [ ] **Step 1: Use current public primary sources** for IVAI Bot, Void Ads, and Prime Agent as recorded in `docs/sources/2026-12-06-ilivir3-portfolio-sources.md`. Do not repeat undocumented performance, user, customer, or runtime claims. Keep Eggino's name and verification gap explicit; add no invented details or link.
- [ ] **Step 2: Use authentic public media** for IVAI Bot and Void Ads; retain Prime Agent's clearly labeled conceptual illustration. Do not make or use a product screenshot for Eggino.
- [ ] **Step 3: Replace the superseded dataset with the four requested entries**; verify slugs, outbound links, bilingual descriptions, media notes, and the pending state against the source record.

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

- [ ] **Step 1: Update the primary navigation** to Home, Projects, Services, About, Contact; keep active state, accessible mobile menu, Escape-to-close, route-change close, and visible keyboard focus.
- [ ] **Step 2: Rework the home hero** with factual studio copy, larger type, clear mailto collaboration CTA, a Projects action, and the static custom artwork poster.
- [ ] **Step 3: Replace the existing generic hero scene with procedural Three.js artwork** in `src/components/three/HeroScene.tsx`, built from original geometry and the approved palette; dynamically load it only on desktop, when visible, after idle, and when reduced motion is off. Keep the poster behind it and report WebGL context loss so the canvas unmounts.
- [ ] **Step 4: Rebuild selected work cards** as an editorial composition with accurate media captions, links to internal details, and only verified repository, site, or Telegram-bot actions; Eggino has no external action.
- [ ] **Step 5: Refine shared color/type/spacing/focus/reduced-motion tokens** while preserving navy/teal/purple and removing gratuitous glow or animation.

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

- [ ] **Step 1: Compose Home** from the hero, four requested project entries (with Eggino visibly pending), a concise collaboration invitation, and contact action; remove stale feed/timeline/donation/duplicate system sections from the public home composition without deleting unrelated source files.
- [ ] **Step 2: Make English the primary/default UI language**, retain Persian as an optional translation, and ensure first-visit initialization defaults to English regardless of browser locale while preserving an explicitly saved language choice.
- [ ] **Step 3: Make Projects and Project Details use only the curated dataset**, show accurate media notes and alt text, provide working breadcrumbs/related links, retain verified repository/site/bot actions, and make Eggino's pending status explicit without outbound actions.
- [ ] **Step 4: Add Services as a clear “ways to collaborate” page**, describing only evidenced capability areas without inventing client history, guarantees, pricing, or availability.
- [ ] **Step 5: Add About as a concise factual profile of ILIVIR3/ILIV007** with no unsupported audience or timeline claims.
- [ ] **Step 6: Add Contact as a dedicated route** using the existing public email/social destinations and a plain HTML mailto action.
- [ ] **Step 7: Add English-based route metadata and update the document’s site title/description**; check canonical/share paths and ensure no removed Lab or stale project claims remain public.

### Task 4: Local preview, QA, and handoff

**Files:**
- Keep: inherited `package-lock.json` targeted security update; do not add dependencies unless a concrete blocking need is reviewed first.
- Create: `docs/handovers/2026-12-06-ilivir3-editorial-atelier.md`
- Create: homepage and project-page review screenshots under `.impeccable/review/`

- [ ] **Step 1: Review the inherited lockfile change and Node engine compatibility**; do not broaden dependency updates or run automatic audit fixes.
- [ ] **Step 2: Run** `npm run lint`, `npm run typecheck`, `npm run build`, and `npm audit`; record exact exit status and any remaining advisories.
- [ ] **Step 3: Run a local browser preview and check all six routes** in desktop/mobile sizes and EN/FA RTL; verify route links, email CTA, project filters/details, accessible names, alt text, contrast, keyboard/focus, no overflow, console/network failures, reduced motion, menu behavior, and WebGL failure fallback.
- [ ] **Step 4: Capture and inspect home and Projects-page screenshots** in English and Persian RTL for review, plus any additional breakpoint captures required by QA; run the Impeccable detector once on changed UI files.
- [ ] **Step 5: Review the complete diff and public route/link inventory**; commit only on the isolated feature branch and prepare a draft PR only if safe existing GitHub authentication is available. Do not merge or deploy.
- [ ] **Step 6: Write the handover** with exact changed files, rationale, branch/commit state, tests, preview URL, screenshot paths, PR status, production status, and open review items; sign `Agent: Billy`.


## Scope Update — 2026-12-06 (Billy)

This addendum supersedes the earlier three-item inventory in Task 1 and any copy that names TradeAgent IV or Arkeen Serpent as current showcase examples. The current showcase candidates are **Eggino**, **IVAI Bot**, **Void Ads**, and **Prime Agent**. Verified exact destinations and evidence are recorded in `docs/sources/2026-12-06-ilivir3-portfolio-sources.md`: IVAI Bot repository `https://github.com/ILIV007/IVAI-bot` and bot `https://t.me/IVAI_Llm_bot`; Void Ads repository `https://github.com/ILIV007/Void-ads` and site `https://iliv007.github.io/Void-ads/`; Prime Agent repository `https://github.com/ILIV007/Prime-agent` and site `https://iliv007.github.io/Prime-agent/`. **Eggino remains unverified**: no public link or project facts may be invented, so the local preview must mark details pending and omit external actions until a source is supplied. Add the supplied Instagram profile URL `https://www.instagram.com/6lue_kn1gh7/` as a plain social link only; do not say who manages it.

Billy also approved a verified temporary sandbox preview for review. Bind the Vite server to `0.0.0.0` on a free port, verify both `localhost` and the provided sandbox forwarding URL, keep the service running, and capture home and project-page screenshots in English plus Persian RTL where feasible. Do not deploy to, modify, or configure Cloudflare or production.
