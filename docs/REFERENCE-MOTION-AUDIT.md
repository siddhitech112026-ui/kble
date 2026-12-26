# Reference Motion & Typography Audit

**Target Motion & Typography Reference:** `https://www.peafowlpolymers.com/`  
**Target Business & Conversion Reference:** `https://siddhitech.store/`  
**Audit Method:** Live rendering inspection using headless Google Chrome via Playwright across Desktop (`1440×900`), Tablet (`768×1024`), and Mobile (`390×844`) viewports, plus inspection of `document.fonts`, computed CSS styles, public stylesheet (`index-fql24jDt.css`), and public bundle library markers (`index-DyzC8q6D.js`).  
**Audit Date:** 2026-12-26

---

## 1. Observed Animation Patterns (`peafowlpolymers.com`)

### Technology & Runtime Verification
- **Framework:** React SPA with `react-router` (Vite-bundled `assets/index-DyzC8q6D.js`).
- **Animation Libraries Checked:** `gsap`: **0** matches, `ScrollTrigger`: **0** matches, `SplitText`: **0** matches, `lenis`/`Lenis`: **0** matches, `framer-motion`: **0** matches. No `window.gsap`, `window.ScrollTrigger`, or `window.Lenis` globals were present.
- **Actual Animation Techniques Used:**
  - `IntersectionObserver` (3 references in bundle) toggling `.in-view` on elements with `.reveal`, `.fade-up`, `.fade-right`, `.fade-left`, and `.zoom-in` classes with stagger delay helpers (`.delay-1`, `.delay-2`, `.delay-3`).
  - CSS transitions driven by centralized `:root` cubic-bezier timing tokens.
  - CSS `@keyframes` animations (`pageFadeIn`, `fadeIn`, `mobileLinkIn`, `scrollBob`, `twinkle`, `shimmer`, `spin`).
  - `requestAnimationFrame` (8 references in bundle) for subtle pointer/hero parallax and stat counter animations (`0+` -> `9+`, `927+`, `185+` on scroll).

### First-Load, Hero & Scroll Sequences
- **Initial Load:** No blocking full-screen preloader or artificial delay (`fixedOverlays: []` at `t=200ms`; hero `h1` is immediately rendered at `opacity: 1`).
- **Hero Entrance:** Elements inside the hero carry `.reveal.fade-up.delay-1/2/3.in-view` and `.reveal.zoom-in.delay-2.in-view`. The hero background image (`.hero-peacock`) uses a directional horizontal CSS mask (`mask-image: linear-gradient(90deg, transparent 0%, black 12%)`) over a deep navy gradient (`#04070f -> #0a1428`) and transitions `transform` smoothly (`0.25s ease-out`).
- **Scroll Indicator:** Vertical `SCROLL` label (`writing-mode: vertical-rl`) paired with a bordered pill and an infinite `scrollBob` (`1.8s ease-in-out infinite`) gold dot (`.scroll-dot`), hidden on smaller screens.
- **Scroll Behavior:** Native CSS `scroll-behavior: smooth` on `html`. No custom smooth-scroll hijacking (no Lenis on Peafowl; note that `siddhitech.store` *does* use `Lenis` (`<html class="lenis">`) and a sticky `.story-stage` at `top: 140px`).
- **Sticky / Resizing Navigation:** `<nav class="navbar">` is `position: sticky`. At scroll `y = 0`, height is `85.625px` with background `rgba(4, 9, 19, 0.97)`. After scrolling (`y = 500px`), `.navbar-scrolled` activates, compacting height to `72.84px` with `rgba(3, 7, 15, 0.98)` and `backdrop-filter: blur(10px)`.
- **Navigation Link Underlines:** `.nav-link::after` renders a `2px` gold gradient underline (`width: 0 -> 100%` over `0.4s cubic-bezier(0.4, 0, 0.2, 1)` on `:hover` and `.active`).
- **Dropdown & Mobile Drawer:**
  - Desktop `Products` dropdown opens via opacity/visibility/transform transitions.
  - Mobile drawer (`.mobile-menu`) expands `max-height: 0 -> 720px` over `0.8s cubic-bezier(0.16, 1, 0.3, 1)` with `.mobile-link` items sliding in via `mobileLinkIn` (`translateX(-14px) -> 0`).
- **Page Transitions:** Navigating between routes (verified clicking `About Us` -> `/about`) applies `.page-transition` on `<main>`, running `@keyframes pageFadeIn` (`0.55s cubic-bezier(0.16, 1, 0.3, 1) both`, `opacity: 0, translateY(14px) -> 1, 0`).

---

## 2. Confirmed Font Families (`document.fonts` & Computed Styles)

| Role | Font Family | Loaded Weights Observed | Source |
| :--- | :--- | :--- | :--- |
| Headings (`h1`, `h2`, `h3`) | `Poppins` (fallback `Inter`, system sans) | `600`, `700`, `800` (400, 500, 900 declared) | Google Fonts (`fonts.googleapis.com`) |
| Body, Nav, Eyebrows, Buttons | `Inter` (fallback system sans) | `400`, `500`, `600`, `700` (300 declared) | Google Fonts (`fonts.googleapis.com`) |

- **Licensing:** Both `Poppins` and `Inter` are SIL Open Font License (OFL) Google Fonts.
- **Comparison with `siddhitech.store`:** Siddhi Tech uses `Outfit` (`400`, `600`, `700`) for display headings (`88px` desktop H1, `60px` H2) and `Inter` (`400`, `16px`) for body text.

---

## 3. Font Weights, Heading Sizes, and Spacing (`peafowlpolymers.com`)

| Element | Computed `font-family` | Desktop (`1440px`) | Mobile (`390px`) | Weight | Line Height | Letter Spacing |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `h1.hero-title` | `Poppins` | `44px` (`clamp(1.9rem, 3.4vw, 2.75rem)`) | Scales via `clamp` | `800` | `55px` (`1.25`) | `-0.44px` (`-0.01em`) |
| `h2.industries-title` / `.solutions-title` | `Poppins` | `36px` | Scales via `clamp` | `700` | `45px` (`1.25`) | `-0.36px` (`-0.01em`) |
| `h2.cta-heading` | `Poppins` | `32px` | Scales via `clamp` | `700` | `43.2px` (`1.35`) | `-0.32px` |
| `h3` (stat counters) | `Poppins` | `28px` | — | `700` | `28px` (`1.0`) | `-0.28px` |
| `p.hero-subtitle` | `Inter` | `16.8px` (`1.05rem`) | — | `400` | `28.56px` (`1.7`) | `normal` |
| `.nav-link` | `Inter` | `14.72px` (`0.92rem`) | Mobile drawer links | `500` | — | `normal` |
| `.btn-nav-cta` | `Inter` | `14.72px` | — | `600` | `23.85px` | `normal` |
| `.eyebrow` | `Inter` | `14.08px` | — | `700` | `22.81px` | `1.97px` (`0.14em`) |

Observed CSS `clamp()` rules in stylesheet:
- `clamp(1.9rem, 3.4vw, 2.75rem)`
- `clamp(2rem, 5vw, 4.5rem)`
- `clamp(1.5rem, 2.8vw, 3.25rem)`
- `clamp(1.8rem, 3.2vw, 2.5rem)`
- `clamp(1.65rem, 2.8vw, 2.25rem)`
- `clamp(1.5rem, 2.6vw, 2rem)`
- `clamp(1.25rem, 2vw, 1.5rem)`

---

## 4. Observable Animation Durations & Easing Curves

Directly observed in `:root` CSS custom properties and computed styles on `peafowlpolymers.com`:
- `--transition-fast`: `0.2s cubic-bezier(0.4, 0, 0.2, 1)` (hover color, button hover, padding)
- `--transition-normal`: `0.4s cubic-bezier(0.4, 0, 0.2, 1)` (nav underline `width`, card elevation, transforms)
- `--transition-slow`: `0.8s cubic-bezier(0.16, 1, 0.3, 1)` (mobile drawer `max-height`, expressive reveals)
- `--transition-bounce`: `0.5s cubic-bezier(0.34, 1.56, 0.64, 1)` (pill CTA micro-bounce)
- Route transition (`main.page-transition`): `0.55s cubic-bezier(0.16, 1, 0.3, 1) both` (`pageFadeIn`)
- Hero image transform transition: `0.25s ease-out`
- Scroll dot loop: `1.8s ease-in-out infinite`
- Reduced-motion media query present (`@media (prefers-reduced-motion: reduce)`).

---

## 5. Scroll-Linked & Sticky Behavior

- **Peafowl Polymers:**
  - Total desktop scroll height: `3258px` (`scrollWidth: 1440px`, zero horizontal overflow).
  - Sticky header shrinks cleanly on scroll (`85.6px` -> `72.8px`) with subtle backdrop blur.
  - Scroll reveals animate once upon entering viewport via `IntersectionObserver` (`.reveal` -> `.in-view`).
  - Stat counters animate upwards (`0+` -> target) when scrolled into view.
  - Floating scroll-to-top circular button appears in the bottom-right after scrolling down.
- **Siddhi Tech (Business & Conversion Reference):**
  - Total desktop scroll height: `13736px`.
  - Uses `Lenis` smooth scrolling and a sticky visual story panel (`.story-stage`, `position: sticky; top: 140px; height: 507px`) paired with scrolling narrative chapters (`01`–`06`), plus a 6-item interactive service selector (`01 Websites`..`06 Maintenance`) with right-side media preview.

---

## 6. Desktop, Tablet & Mobile Differences

- **Desktop (`1440×900`):** Full horizontal nav bar with centered links, dropdown trigger (`Products`), two right-hand pill CTAs (`Technical Support` + gold `Request a Sample`), left-aligned hero content beside right-edge masked hero visual (`aspect-ratio: 1600/636`), bottom 3-column dark trust bar, and horizontal 5-card / 3×2 grid sections.
- **Tablet (`768×1024`) & Mobile (`390×844`):**
  - Hero switches from side-by-side overlay to stacked vertical composition: rounded hero visual card (`max-width: 460px; height: 300px`) centered *above* the hero title and copy, with `mask-image: none` so the focal subject remains clear.
  - Vertical `SCROLL` pill indicator is hidden on smaller viewports (`.scroll-indicator { display: none }`).
  - Navigation collapses into hamburger button + expandable `.mobile-menu` drawer with staggered link entrance.
  - Zero horizontal overflow observed (`scrollWidth === innerWidth`).

---

## 7. Proposed KBL Enterprises Equivalents

To pair **Siddhi Tech's** corporate storytelling, 6-service showroom, and sticky chapter narrative with **Peafowl Polymers'** refined timing, visual polish, and crisp interactive restraint — elevated with GSAP (`ScrollTrigger`, `SplitText`) + `Motion` for KBL's Regal Modern 3.1 architecture:

1. **Typography System:**
   - Adopt KBL's tailored Regal Modern 3.1 pairing (all SIL OFL Google Fonts):
     - **Display Headings:** `Manrope` (700/800, crisp modern authority echoing Peafowl's geometric clarity while pairing seamlessly with Lato in the KBL logo)
     - **Body & Navigation:** `Lato` (400/500/700, directly matching the `Lato Bold` / `Lato Medium` KBL wordmarks)
     - **Editorial Serif Accent (`<em>`):** `Cormorant Garamond` Italic (400/500/600 italic in royal gold `#C5A059` / dark gold `#86672E`)
     - **Kannada Script:** `Noto Sans Kannada` (zero negative letter-spacing, zero character splitting, `line-height: 1.4+`)
   - Fluid hero scale: `clamp(2.65rem, 6.2vw, 6.25rem)` (~42.4px mobile to ~100px desktop, staying comfortably inside the `76–120px` desktop and `42–56px` mobile target without horizontal overflow).

2. **Motion & Timing Tokens (`src/lib/motion/tokens.ts`):**
   - Preserve Peafowl's crisp easing discipline (`cubic-bezier(0.16, 1, 0.3, 1)` for expressive reveals, `cubic-bezier(0.4, 0, 0.2, 1)` for UI transitions) mapped to GSAP (`power3.out` for entrances, `power4.inOut` for curtain transitions) and Motion springs (`stiffness: 340, damping: 32`) for Dynamic Island and shared-layout tabs.
   - Replace Peafowl's simple `.reveal` CSS fade-ups with varied GSAP/ScrollTrigger techniques:
     - Masked line-by-line `SplitText` hero reveal (`overflow: hidden` wrappers)
     - Directional `clip-path` image wipes (`RevealImage`) with subtle scale settle (`1.06 -> 1`)
     - ScrollTrigger scrubbed editorial emphasis (`ScrollStory` / `ScrollHighlight`)
     - Sticky desktop visual story stage (`Find · Prepare · Build · Move`, inspired by Siddhi Tech's `.story-stage`) that degrades to clean natural stacking on mobile (`<= 900px`).

3. **Navigation, Brand Intro & Page Transitions:**
   - **Brand Intro:** Brief (~1.3s total) once-per-session SVG shield reveal using the exact supplied KBL shield/crest paths, immediately skippable and bypassed under `prefers-reduced-motion`.
   - **Navigation:** Sticky header that smoothly resizes (`88px -> 72px`) with backdrop blur on scroll, rolling text links (`RollingText`), `2px` gold underline reveal (`AnimatedLink`), staggered `Services` mega-menu, and accessible mobile drawer (`Motion`).
   - **Page Transitions:** Coordinated lightweight navy/gold curtain transition (`PageTransition`) integrated safely with Next.js App Router links, browser back/forward, modifier keys, and rapid clicks, with immediate fallback under reduced motion.

4. **Dynamic Island & Service Showroom:**
   - Upgrade the KBL Contact Island (`Cult UI` Dynamic Island pattern powered by `Motion` shared-layout morphing) with KBL shield emblem, direct phone links, and service-aware enquiry preselection.
   - Upgrade the 6-service showroom (`Property`, `Documentation`, `Construction`, `Finance`, `Automobile`, `Travel`) with Motion `layoutId` active tab underline + GSAP-scoped content/image clip-path reveal, resilient to rapid tab switching.

---

## 8. Details That Could Not Be Verified

- Individual sub-page animations on `/products/*` or `/industries` of `peafowlpolymers.com` were not separately navigated beyond `/` and `/about`.
- Exact scroll-triggered frame timings of Peafowl's counter increment were observed via CSS/DOM snapshots (`0+` -> `9+`/`10+`, `927+`/`1000+`) rather than frame-by-frame video capture.
- Both sites were audited in headless Chrome with JavaScript enabled; no proprietary source files or restricted font assets were copied.
