# KBL Enterprises — Regal Flow 5.0 Review & Verification Report

## 1. Component-Level Animation Coverage

| Component / Area | Motion Level | Assigned Engine | Implemented Behavior |
| --- | --- | --- | --- |
| **Motion Tokens (`tokens.ts`, `globals.css`)** | Foundation | Shared | Semantic durations (`press: 0.10s`..`routeTransition: 0.55s`), staggers, distances, easings, 4 springs (`surfaceSpring`, `indicatorSpring`, `tileSpring`, `controlSpring`), synced CSS custom properties. |
| **Orchestration (`orchestration.tsx`, `SectionChoreography.tsx`)** | Foundation | GSAP | `OrchestrationProvider` guarantees single-owner parent timelines so child `RevealText`, `RevealImage`, and `ScrollReveal` never spawn duplicate `ScrollTrigger`s. |
| **Typography (`RevealText.tsx`, `ScrollStatement.tsx`)** | Level 2 | GSAP (`SplitText`, `ScrollTrigger`) | English `hero`/`editorial` headings use `SplitText` (`lines`, `mask: 'lines'`, `autoSplit` once-only guard); Kannada uses unclipped whole-block reveals; `ScrollStatement` scrubs Slate `#475569` → Navy `#101827` / Ink Gold `#795922`. |
| **Imagery (`RevealImage.tsx`, `Photo`)** | Level 2 | GSAP + CSS | `portal`, `curtain`, `arch`, `card`, and `subtle` mask variants on `.kbl-reveal-media`; fine-pointer hover zoom preserved on inner `<img>`; WebP `srcSet` intact. |
| **Buttons & Links (`MotionButton.tsx`, `AnimatedLink.tsx`)** | Level 3 | CSS | Directional edge-sweep fill (`::before`), immediate `:active` press (`100ms`), animated gold→crimson underline sweep (`scaleX`), single text node. |
| **Hero & Slideshow (`HeroSection.tsx`)** | Level 1 | GSAP + WAAPI + CSS | Single semantic `<h1>` (3 lines), once-per-session coordinated timeline, 5800ms dwell, selective image loading (`fetchPriority="high"` on slide 0), request-sequence decode guard, reduced-motion pause enforcement. |
| **Division Strip & About (`HomeView.tsx`)** | Level 2–3 | GSAP + CSS | Tight stagger strip with icon lift; `SectionChoreography` About timeline (`arch` mask + gold outline + eyebrow + heading + body + CTA). |
| **Expandable Service Tiles (`ExpandableServiceTile.tsx`)** | Level 2 | GSAP + Motion + CSS | Row-grouped `ScrollTrigger.batch` entrance; stationary outer `.division` with `.division-surface` hover lift; single-open inline preview (`items-start` grid prevents adjacent card stretch). |
| **Service Showroom (`ServiceShowroom.tsx`)** | Level 1 | Motion | `indicatorSpring` `layoutId="show-line"` tab pill + coordinated media/copy layer reveal over `inert` inactive panels. |
| **Scroll Story & Progress (`ScrollStory.tsx`, `ScrollProgress.tsx`)** | Level 2 | rAF + Motion + CSS | Frame-coalesced bidirectional chapter tracking (`01`..`04`), animated chapter digit, SVG ring progress, and `transform: scaleX()` top gold scroll progress bar. |
| **Process Timeline (`ProcessTimeline.tsx`)** | Level 2 | GSAP (`DrawSVGPlugin`) | Desktop curved gold SVG draw synchronized with 4 sequential milestone badges & cards; responsive vertical rail on mobile. |
| **Who We Serve, Why KBL & Footer (`HomeView.tsx`, `Footer.tsx`)** | Level 4 | GSAP + CSS | Group-staggered editorial cards (non-interactive cards keep default cursor) and 4-column footer choreography. |
| **Header, Mega Menu & Mobile Nav (`Header.tsx`, `Language.tsx`)** | Level 3 | Motion + CSS | 3-island Split Nav initial settle, `72/28` hysteresis, keyed Motion mega-menu preview, top-right rounded mobile `<dialog>` mask, and Motion measured `#mobile-services` accordion (`inert` when collapsed). |
| **Dynamic Island (`ContactIsland.tsx`)** | Level 1 | Motion | Persistent `.assist-shell`, `ResizeObserver` intrinsic sizing, `surfaceSpring (320/33/0.8)`, `controlSpring` chevron, staggered internal row reveal. |
| **FAQ & Enquiry Form (`FaqAccordion.tsx`, `EnquiryForm.tsx`)** | Level 3 | Motion + CSS | `controlSpring` `<Plus>` rotation inside fixed `32px` badge, smooth height/opacity FAQ answers, `AnimatePresence` validation alerts, confirmation badge, prepared summary, and Copy/Copied feedback. |
| **Inner Pages & Page Transitions (`InnerPages.tsx`, `RouteTransition.tsx`)** | Level 1–4 | Motion + View Transition API + CSS | Subject-tuned motion profiles across all 6 service detail pages, About, Services Overview, Who We Serve, Process, Contact, Enquiry, Privacy, and 404; 3 context-aware route transition variants (`corporate-curved`, `overview-detail`, `service-to-service`) plus `@view-transition { navigation: auto; }`. |

---

## 2. Development Skill Usage & Findings

All three requested skill sets were installed at project level under `.agents/skills/` (workspace discovery root per `agy-customizations`) and actively applied:

1. **Karpathy Guidelines (`.agents/skills/karpathy-guidelines/SKILL.md`):** Guided surgical edits, single-owner `OrchestrationProvider` context without speculative over-abstraction, and verifiable regression assertions.
2. **Impeccable (`.agents/skills/impeccable/SKILL.md`, engine `0.1.56`):**
   - `animate.md` & `craft-floor.md` guided keeping outer `.division` hit-boxes stationary while lifting `.division-surface` (eliminating edge-hover flicker), avoiding low-opacity text traps, and matching timing to interaction distance.
   - `impeccable detect --json src` returned `[]` (0 static findings).
   - Visual inspection of rendered captures (`tile-expanded-en.jpg`) caught and fixed `.division li` `/` dividers bleeding into expanded audience bullets, and removed outer hit-box translation on `.related-division-card`.
3. **Unslop (`.agents/skills/unslop/SKILL.md`):** Eliminated uniform fade-up repetition across sections (replacing with `SplitText` line masks, varied image clip masks, scrubbed `ScrollStatement`, `DrawSVG` process path, and `SectionChoreography`), prevented duplicated rolling labels, and preserved Kannada script integrity.

---

## 3. Third-Party Component & Guidance Attribution

No external UI component registry packages were added as runtime dependencies; existing `gsap`, `@gsap/react`, `motion`, `lucide-react`, `react-hook-form`, and `zod` packages power all implementations:

- **Cult UI (`@cult-ui/dynamic-island`, `@cult-ui/expandable`):** Inspected for Dynamic Island state separation and expandable card layout concepts; retained KBL's intrinsic `ResizeObserver`-measured `ContactIsland` and built original single-open `ExpandableServiceTile` tailored to KBL's `items-start` grid.
- **Aceternity UI:** Inspected for asymmetric showcase & expandable card transitions; replaced with original CSS/Motion/GSAP implementations preserving KBL's curved Regal Flow geometry.
- **Skiper UI (`CssLink`) & 21st.dev & Astryx (`Collapsible`):** Referenced for underline sweeps (`scaleX`), accordion disclosure patterns, and accessible `inert`/focus handling.
- **Modern Web Guidance (`modern-web-guidance`):** Retrieved `motion`, `same-document-transitions`, `cross-document-transitions`, `accordion`, `forms`, and `animate-to-intrinsic-sizes`, shaping `@view-transition`, WCAG 2.2.2 carousel pause behavior, `prefers-reduced-motion` handling, and non-clipped focus rings.

---

## 4. Before-and-After Captures & Motion Recordings

Stored under `docs/review/5.0/`:
- **Baseline:** `docs/review/5.0/baseline/` (`home-en-1440.jpg`, `home-en-390.jpg`, `home-kn-1440.jpg`, `home-kn-390.jpg`, `services-en-1440.jpg`, `enquiry-en-1440.jpg`).
- **After:** `docs/review/5.0/after/` (9 captures including `tile-expanded-en.jpg`, `service-detail-en-1440.jpg`, `about-en-1440.jpg`).
- **14 Interaction Recordings (`docs/review/5.0/recordings/*.gif`):**
  1. `01-homepage-entrance.gif` (1.5M) — `avgFrameMs: 17.4`
  2. `02-hero-slideshow.gif` (1.5M) — `avgFrameMs: 16.7`, `slowFrames: 0`
  3. `03-button-interactions.gif` (240K) — `avgFrameMs: 16.7`, `slowFrames: 0`
  4. `04-service-tile-hover.gif` (1.3M) — `avgFrameMs: 16.7`, `slowFrames: 0`
  5. `05-service-tile-expansion.gif` (1.4M) — `avgFrameMs: 16.7`, `slowFrames: 0`
  6. `06-service-showroom.gif` (978K) — `avgFrameMs: 16.7`, `slowFrames: 0`
  7. `07-scroll-story.gif` (851K) — `avgFrameMs: 16.7`, `slowFrames: 0`
  8. `08-navbar-consolidation.gif` (66K) — `avgFrameMs: 16.7`, `slowFrames: 0`
  9. `09-mega-menu.gif` (783K) — `avgFrameMs: 16.7`, `slowFrames: 0`
  10. `10-mobile-nav.gif` (832K) — `avgFrameMs: 16.7`, `slowFrames: 0`
  11. `11-dynamic-island.gif` (1003K) — `avgFrameMs: 16.7`, `slowFrames: 0`
  12. `12-page-transition.gif` (681K) — `avgFrameMs: 17.2`
  13. `13-kannada-interactions.gif` (1.3M) — `avgFrameMs: 16.7`, `slowFrames: 0`
  14. `14-enquiry-confirmation.gif` (460K) — `avgFrameMs: 16.7`, `slowFrames: 0`

---

## 5. Browser Verification & Performance Observations

- **Build & Static Checks:** `npm run typecheck` (0 errors), `npm run lint` (`oxlint src tests`: 0 warnings, 0 errors across 40 files), `npm run build` (Next 16.3.3 static export, 62/62 pages).
- **Extended Playwright Suite (`CHROME_PATH=/opt/google/chrome/chrome npm run verify`):**
  - **61/61** static HTML destinations verified (including `/en/...` and legacy service aliases + `404`).
  - **9 viewports** (`320`..`1920`) × **2 languages** (`en`, `kn`) = **18** boundary checks passed with 0 horizontal overflow and 0 clipped labels.
  - **14 axe-core WCAG 2.0/2.1/2.2 A/AA scans** passed with **0 violations**.
  - **Dynamic Island:** 103 frames (EN) and 104 frames (KN) verified `250×58` → `364×407`/`446` → `250×58`, continuous radius (`29` → `26`), stable anchor (`878, 1416`), 35px emblem intact.
  - **Performance (Local Static Server, Headless Chrome):**
    - English (`/`): `LCP = 164ms`, `CLS = 0.0031`, `h1Count = 1`
    - Kannada (`/kn`): `LCP = 208ms`, `CLS = 0.0027`, `h1Count = 1`
    - Slow-network secondary image throttling: Hero headline and primary CTA immediately visible and interactive.
    - **4× CPU-throttled scroll + Dynamic Island profile (`89` samples):** `avgFrameMs = 17.4ms`, `maxFrameMs = 33.4ms`.

---

## 6. Documented Limitations

- **Cross-Browser Coverage:** Headless Google Chrome / Chromium was verified (`browsers.chromium: true`). Playwright Firefox and WebKit browser binaries were not installed in this Linux container (`browsers.firefox: false`, `browsers.webkit: false`), so native Firefox, desktop Safari, and iOS Safari rendering could not be executed locally; all View Transition API (`@view-transition`) and `SplitText` features are guarded by progressive fallbacks.
- **Standalone Lighthouse CLI:** Metrics were measured directly via Chrome PerformanceObserver (`LCP`, `CLS`) and CDP frame profiling rather than a separate Lighthouse CLI run.
- **Business Confirmation:** Per `PRODUCT.md`, business details remain unconfirmed for public release (`noindex` retained; frontend-only enquiry preparation only).
