# Animation & Motion Architecture

## 1. Engine Separation Policy
To avoid competing transforms or animation-engine conflicts on the same DOM elements:
- **GSAP + `@gsap/react` (`ScrollTrigger`, `SplitText`)** handles timeline choreography, initial brand intro, page curtain wipe, hero line reveals, clip-path image masks, scroll-scrubbed editorial statements, and sticky desktop chapter triggers.
- **Motion (`motion/react`)** handles stateful React UI transitions: `ServiceShowroom` active-tab `layoutId` underline, `ContactIsland` (Cult UI Dynamic Island pattern) shared-layout morphing, `Header` mega-menu and mobile drawer, and `FaqAccordion` expand/collapse.
- **CSS Transitions** handle lightweight microinteractions: `AnimatedLink` gold underline expansion (`0.4s cubic-bezier(0.4, 0, 0.2, 1)`), `RollingText` dual-track hover shift (`0.36s cubic-bezier(0.16, 1, 0.3, 1)`), and focus-visible outlines.

## 2. Core Modules
- `src/lib/motion/tokens.ts` — Centralized durations, GSAP easing strings, CSS cubic-bezier tuples, and Motion spring presets.
- `src/components/motion/MotionProvider.tsx` — Registers GSAP plugins, tracks `prefers-reduced-motion`, exposes `navigate()` for coordinated curtain page transitions with safety fallback timers, and refreshes `ScrollTrigger` after `document.fonts.ready` and route updates.
- `src/components/motion/BrandIntro.tsx` — Once-per-session (`sessionStorage`) SVG shield outline draw + KBL emblem + wordmark entrance on the homepage (~1.35s total) with a Skip button and reduced-motion bypass.
- `src/components/motion/PageTransition.tsx` — Coordinated incoming page reveal synced with `MotionProvider`'s navy/gold curtain overlay; external links, modifier keys (`Cmd`/`Ctrl`/`Shift`/`Alt`), and back/forward browser history remain native and unblockable.
- `src/components/motion/RevealText.tsx` — Masked `SplitText` (`lines` or `words`) for English headings; automatically falls back to unsplit block fade-slide when `locale === 'kn'` so Kannada ligatures never break.
- `src/components/motion/RevealImage.tsx` — Directional `clip-path` wipe (`horizontal`, `vertical`, `center`) paired with subtle scale settle (`1.07 -> 1`) and hover crop zoom (`1.035`).
- `src/components/motion/ScrollReveal.tsx` — ScrollTrigger once-only entrance for cards, audiences, and lists (`y`, `x`, `scale`, staggered children).
- `src/components/motion/ParallaxImage.tsx` — Desktop-only (`>=900px`) scrubbed subtle vertical image parallax.
- `src/components/motion/ScrollStatement.tsx` — Word-by-word ScrollTrigger scrub emphasis (`opacity: 0.28 -> 1`) for the editorial brand statement.
- `src/components/motion/ScrollStory.tsx` — Desktop sticky visual stage (`top: 7rem`, `>=1024px`) paired with scrolling `Find · Prepare · Build · Move` chapters; stacks naturally on mobile/tablet without scroll hijacking.
- `src/components/motion/RollingText.tsx` & `AnimatedLink.tsx` — Dual-track rolling label and gold underline links integrated with the route transition controller.

## 3. Lifecycle & Cleanup Guarantees
- All GSAP animations run inside `useGSAP(..., { scope })` so React 19 Strict Mode double-invocations and component unmounts automatically revert `SplitText` wrappers and kill `ScrollTrigger` instances.
- `ServiceShowroom` explicitly calls `gsap.killTweensOf(...)` before starting a new timeline so rapid tab switching never leaves stale transforms or clipped images.
