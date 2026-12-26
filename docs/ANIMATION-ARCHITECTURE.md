# Regal Flow 5.0 — Motion Architecture & Ownership

## 1. Engine Partitioning (Zero Multi-Engine Conflicts)

Each DOM layer has strictly one animation owner:

| Surface / Layer | Owner | Responsibilities |
| --- | --- | --- |
| **Centralized Tokens (`src/lib/motion/tokens.ts`)** | Shared | Semantic durations (`press: 0.10`..`routeTransition: 0.55`), staggers (`tight: 0.045`, `normal: 0.065`, `expressive: 0.09`), distances, GSAP eases, cubic-bezier tuples, and 4 tuned Motion springs (`surfaceSpring`, `indicatorSpring`, `tileSpring`, `controlSpring`), synced to `:root` CSS vars in `src/app/globals.css`. |
| **Parent-Child Orchestration (`src/lib/motion/orchestration.tsx`)** | GSAP (`SectionChoreography`) | `OrchestrationProvider` sets `active = true` inside `SectionChoreography`. Child `RevealText`, `RevealImage`, and `ScrollReveal` read `useIsParentOrchestrated()` and skip initializing independent ScrollTriggers so parent timelines own entrance choreography without conflicts. |
| **Typography (`RevealText`, `ScrollStatement`)** | GSAP (`SplitText`, `ScrollTrigger`) | English `hero`/`editorial` headings use `SplitText` (`type: 'lines'`, `mask: 'lines'`, `aria: 'auto'`, `autoSplit: true` with once-only animation guard) after `document.fonts.ready`. Kannada (`:lang(kn)`) and `section`/`supporting`/`accent`/`number` variants animate as unclipped blocks. `ScrollStatement` scrubs color from Slate `#475569` to Navy `#101827` / Ink Gold `#795922` so text stays WCAG AA compliant at every scroll position. |
| **Imagery (`RevealImage`, `Photo`)** | GSAP (inner `.kbl-reveal-media`) + CSS (inner `<img>` hover zoom) | `RevealImage` animates `clipPath` + `scale` on `.kbl-reveal-media` (`portal`, `curtain`, `arch`, `card`, `subtle` variants) and clears inline properties on completion, keeping fine-pointer `.photo:hover img` transforms on the child `<img>` completely independent. |
| **Hero (`HeroSection`)** | GSAP (mount timeline) + WAAPI (5800ms progress clock) + CSS (900ms crossfade + zoom) | Single semantic `<h1>` with 3 lines. Mount timeline plays once per document session (`heroIntroPlayed` guard). Slide 0 uses `loading="eager"` + `fetchPriority="high"`; slides 1–5 decode selectively with a request-sequence guard (`requestSeq`) so stale decode callbacks cannot override rapid clicks. |
| **Navigation (`Header`, `Language`)** | Motion + CSS | Split Island Navigation with `72px`/`28px` scroll hysteresis, `indicatorSpring` `layoutId="active"`, Motion mega-menu expansion + keyed preview transition, refined top-right rounded clip-path mobile `<dialog>`, and Motion measured `#mobile-services` accordion (`inert` when collapsed, zero `hidden` snap). |
| **Dynamic Island (`ContactIsland`)** | Motion (`ResizeObserver` + `surfaceSpring`) | Preserves the verified persistent `.assist-shell` DOM element, 35px KBL emblem, continuous width/height/radius spring (`320 / 33 / 0.8`), and immediate `inert={!open}` on close, enhanced with `controlSpring` chevron rotation and staggered internal row reveal. |
| **Expandable Tiles & Showroom** | GSAP (`ScrollTrigger.batch`) + Motion (`ExpandableServiceTile`, `ServiceShowroom`) | Row-grouped tile entrance; stationary outer `.division` with `.division-surface` fine-pointer lift; single-open inline preview expansion (`items-start` grid prevents adjacent card stretching). Showroom uses `indicatorSpring` `layoutId="show-line"` + layered Motion media/copy transitions over `inert` inactive panels. |
| **Story, Process, FAQ & Form** | rAF + GSAP (`DrawSVGPlugin`) + Motion + CSS | `ScrollStory` pairs frame-coalesced scroll measurement with Motion chapter counter transitions. `ProcessTimeline` draws desktop curve via `DrawSVGPlugin` synchronized with milestone stages. `FaqAccordion` rotates `<Plus>` inside a fixed `32px` badge (`overflow-hidden`). `EnquiryForm` uses `AnimatePresence` for validation alerts, confirmation badge, prepared summary, and Copy/Copied state. |
| **Page Transitions (`RouteTransition`, `ScrollProgress`)** | Motion + View Transition API + CSS | Context-aware variants (`corporate-curved` with non-blocking curved top ribbon, `overview-detail`, `service-to-service`) keyed by canonical path (ignoring query/hash changes). Cross-document EN ↔ KN navigation opts into `@view-transition { navigation: auto; }` inside `prefers-reduced-motion: no-preference`. |

## 2. Smooth Scrolling Decision

Native scrolling is retained without adding `Lenis`. Native scroll preserves zero-latency wheel/trackpad response, native browser history scroll restoration, keyboard page navigation, `<dialog>` scroll-locking, and deterministic `ScrollTrigger` / `ScrollStory` measurements across all 9 tested viewports and bilingual static roots.

## 3. Reduced Motion & Progressive Enhancement

- Static HTML renders all essential text and imagery at full contrast (`opacity: 1`). Animations never leave off-screen text below WCAG AA contrast.
- `useReducedMotion()` subscribes reactively to `(prefers-reduced-motion: reduce)` changes mid-session across GSAP, Motion, WAAPI (slideshow immediately pauses and cannot auto-resume while reduced motion is active), CSS, and View Transitions.
