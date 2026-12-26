# Regal Flow 5.1

KBL connects households and businesses to six divisions through a calm, physically coherent corporate motion language. A curved opening around the sandstone entrance ties the enterprise to the shield and to the journey through the page. Imagery is descriptive only, with no ownership, inventory, or booking claim.

## Reading order & Motion Hierarchy

Every animation belongs to one of four explicit levels:

1. **Level 1 — Signature Cinematic:** Hero entrance choreography & 5.8s slideshow, context-aware route transitions, Service Showroom selector & media stage, and the persistent measured KBL Fluid Assist Dynamic Island.
2. **Level 2 — Expressive Editorial:** Masked English display headings (`SplitText` line masks on capable desktop, tablet, and mobile browsers) & whole-block Kannada reveals, adaptive curved/directional photographic entrances (`portal`, `curtain`, `arch`, `card`, `subtle`), row-grouped service tiles with single-open inline preview expansion, mobile/tablet storytelling HUD with curved chapter imagery, and sticky desktop scroll storytelling.
3. **Level 3 — Fast Microinteractions:** Directional-fill primary/secondary buttons (`MotionButton`), animated link underlines (`AnimatedLink`), 6-division shortcut strip, Split Island Navigation indicators, morphing mega-menu, FAQ accordion, and form validation/confirmation feedback.
4. **Level 4 — Restrained Supporting:** Body copy, offering rows, 4-column footer choreography, and calm privacy/404 pages.

## Symmetry & Expansion Stability

Centre the Split Island Navigation between equal-width brand and action capsules at `1024px+` whenever both English and Kannada navigation fits cleanly without overflow, switching automatically to the extended tablet header (Emblem + Enquiry CTA + Language + Menu) below `1024px` or when narrow labels require extra breathing room. Pair the hero text and photo in balanced responsive columns at `900px+` and stack with proportionate spacing on small mobile (`320–599px`) and portrait tablet (`600–899px`).

The six division tiles sit in a top-aligned grid (`items-start`) so expanding one card's inline preview never stretches adjacent cards into tall empty surfaces. Only one tile preview expands at a time; opening a second smoothly collapses the first.

## Engine Ownership & Accessibility

- **GSAP + ScrollTrigger + SplitText + DrawSVG:** Owns Hero entrance, `RevealText` (English `SplitText` line masks; whole-block Kannada without clipping), `RevealImage` masks, `ScrollStatement` progressive emphasis (Slate `#475569` → Navy `#101827` / Ink Gold `#795922` maintaining WCAG AA contrast throughout scroll), `SectionChoreography` parent timelines, and `ProcessTimeline` SVG path + milestone sequence. Parent timelines mark `OrchestrationProvider` so child primitives never spawn competing ScrollTriggers.
- **Motion:** Owns Split Island `layoutId` pills, Mega-menu expansion, Mobile `<dialog>` trigger-origin reveal & measured `#mobile-services` accordion (`inert` when collapsed, zero `hidden` snap), persistent `ContactIsland` (`surfaceSpring: 320 / 33 / 0.8`) clamped to `visualViewport` & keyboard height, `ExpandableServiceTile` (`tileSpring`), `ServiceShowroom` tab indicator & single-layer panel transitions, `FaqAccordion`, `EnquiryForm` feedback, and synchronous previous-route `RouteTransition` variants.
- **CSS + WAAPI:** CSS owns fine-pointer hover sweeps, immediate `:active` touch press feedback (`100ms`), link underlines, `@media (max-width: 1023px)` pre-hydration compact navigation, and `kbl-doc-enter` cross-document fallback (omitting `@view-transition { navigation: auto; }` to prevent aborted-transition console errors on rapid static reloads). WAAPI owns the hero slideshow clock (`5800ms`), pausing on explicit user pause, viewport exit, hidden tab, hover, focus, and `prefers-reduced-motion`.

## Type and surfaces

Fontsource variable packages self-host `Outfit Variable`, `Inter Variable`, and `Noto Sans Kannada Variable` with swap display. Kannada uses normal tracking, no case transformation, whole-block motion, `1.48` heading leading, and `1.75` body leading.

| Role | Value |
| --- | --- |
| Hero and footer | Deep Navy `#090F1A` |
| Navigation and assistant | Midnight Navy `#101827` |
| Primary actions | Heritage Crimson `#B51F32` |
| Dark-surface details | Royal Gold `#C5A059` and pale gold highlights |
| Small gold type on light ground | `#795922` |
| Reading surfaces | Warm Ivory `#FAF8F3`, Soft Stone `#E9E4DA`, and white |
| Secondary text | Slate `#475569` |

Local documentation & audits are maintained in `docs/` (`ANIMATION-ARCHITECTURE.md`, `RESPONSIVE-AUDIT-5.1.md`, `DEVICE-VERIFICATION.md`, `PERFORMANCE-REPORT.md`, `MOTION-PARITY.md`, `MOTION-AUDIT-5.0.md`, `REGAL-REVIEW.md`), excluded from Git via `.gitignore`.
