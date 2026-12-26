# Symmetry revision

The current design uses matching left and right curves. The earlier review below records the previous iteration. The original logo, content, service links, bilingual routes and local enquiry behavior are unchanged in this revision.

| Element | Change |
| --- | --- |
| Split navigation | Equal outer widths keep the middle capsule on the viewport centreline. The full navigation starts at 1200px. |
| Hero | Equal columns, a rounded rectangle with an even gold inset, centred image controls and one symmetrical lower curve replace the offset image and tilted outlines. |
| Six divisions | The unequal first row and full-width final banner now share one responsive grid. All six photos use the same ratio. |
| Audience, showroom and story | Matching corner pairs replace alternating shapes. The circular chapter counter is centred. |
| Process | Desktop markers sit at the centre of four equal columns. The mobile sequence keeps its vertical reading order. |
| Inner pages | Matching bottom curves, consistent service portraits, full note borders, equal contact columns and a four-column footer. |

[Desktop](review/symmetry/hero-en1440.jpg) · [Phone](review/symmetry/hero-en390.jpg) · [Kannada desktop](review/symmetry/hero-kn1440.jpg) · [Kannada phone](review/symmetry/hero-kn390.jpg) · [Service index](review/symmetry/divisions-en.jpg) · [Audience](review/symmetry/audience-en.jpg) · [Process](review/symmetry/process-kn.jpg) · [Service detail](review/symmetry/service.jpg)

[Production build](review/symmetry/build.txt) · [Chrome checks](review/symmetry/results.json)

---

# Baseline audit

Chrome at 1440 and 390 in English and Kannada measured a CTA track of 15px containing 30px of labels. The flex stretch and percentage transform shifted both copies 7.5px behind a fixed mask. See review/before-*.jpg. The contact shell changed from 206×50 to 322×327 between samples, fading out the only trigger. Keyed wait-mode replacement, automatic projection and a radius jump from 9999 to 20 left no continuous geometry contract. The exact circular frame was not captured.

Other risks include the English root language on Kannada HTML, path-only locale links, localized service values, permissive digit counting, split DOM nodes, stacked route animations, repeated border grids, a 2.27 MiB hero and a machine-specific verification script.

## Direction

KBL connects households and businesses to six kinds of assistance.
The tone is calm, warm and direct.
The existing sandstone entryway and navy shield set the materials.
Give the hero and service selector the strongest photographic emphasis.
Carry a fine gold arc from the entryway through the journey and process.

## Evidence and visual comparison

| View | Original hovered CTA | Regal Flow |
| --- | --- | --- |
| English desktop | [Before](review/before-en1440.jpg) | [After](review/after-en1440.jpg) |
| English phone | [Before](review/before-en390.jpg) | [After](review/after-en390.jpg) |
| Kannada desktop | [Before](review/before-kn1440.jpg) | [After](review/after-kn1440.jpg) |
| Kannada phone | [Before](review/before-kn390.jpg) | [After](review/after-kn390.jpg) |

The original image and caption were enclosed by a hard rectangle. The new photograph follows a curved edge with a fine gold outline. The first screen now introduces the six divisions through the image controls and opening message. The two CTA destinations and approved headline remain. All CTA labels use natural text boxes. Hover moves the decorative arrow or changes a surface color. The fixed-height rolling track and second text node were deleted.

Compare the [old assistant during replacement](review/before-en14402.jpg) with the [new opening and closing sequence](review/fluid-assist.gif). The GIF is a crop from 88 Chrome screencast frames with a uniform playback delay. It illustrates the geometry, not absolute timing. The numeric samples are in [results.json](review/results.json). Also see [English directory](review/mega-en.jpg), [Kannada directory](review/mega-kn.jpg), [phone navigation](review/mobile-kn.jpg) and [short-screen assistant](review/small-assist-kn.jpg).

## Reference checks

Both homepages were opened in Chrome at 1440 and 390 before implementation. Computed desktop styles confirmed [Siddhi Tech](https://siddhitech.store/) used 700 88px Outfit for its h1 and 17px Inter for paragraph text. [Peafowl](https://www.peafowlpolymers.com/) used 800 44px Poppins for its h1 and 16.8px Inter for paragraph text. The reference screenshots, scroll checks and [previous audit](REFERENCE-MOTION-AUDIT.md) informed the masked photograph, responsive stacking, direct service selection and sticky chapters. The historical audit's recommendations for the old stack are superseded by [DESIGN.md](../DESIGN.md).

## Skill use and review

No project skill installations were present. The official repositories were unpacked to a temporary review directory. This session used the instructions directly. No persistent installation or IDE command registration is claimed.

- [Karpathy guidelines](https://github.com/multica-ai/andrej-karpathy-skills) guided the baseline reproduction, removal of duplicated text rather than per-button overrides, and measurable width, height, focus and route checks.
- [Impeccable](https://github.com/pbakaus/impeccable) provided the Codex playbooks. Its context launcher could not create the engine cache. PRODUCT.md, DESIGN.md and the playbooks were read directly. Manual equivalents of shape, layout and typeset set the reading order and whole-script metrics. Animate and adapt separated the dialog, story and assist geometry. Harden and optimize led to ID validation, reduced-motion live updates and responsive WebP. Critique, audit and polish used Chrome screenshots and axe. No automated Impeccable score is claimed.
- [Unslop by Damir Sokolovsky](https://github.com/heydamir/unslop) informed the screenshot review. Spacing and layout grouped the three islands and opened up the audience sections. Color and icon passes retained the shield palette and consistent line icons. Copy and type passes removed uppercase control styling and replaced technical privacy headings. Detail, image and motion passes removed the solid caption overlay, shifted the photo crop toward the entry and dropped the blocking introduction. Supplied illustrations were reused. No generation prompts were needed.

## Component decisions

The project already had Motion, GSAP, Lucide, React Hook Form and Zod. None of the requested external UI kits were installed as runtime dependencies.

- Inspected [Cult UI instructions](https://www.cult-ui.com/docs/components/dynamic-island) and [registry source](https://www.cult-ui.com/r/dynamic-island.json). The shadcn registry item depends on Motion. Its preset widths, aspect-ratio heights and optional queued transitions do not fit the content-height and immediate reversal requirements. The original local implementation adapts the separation of geometry from content with intrinsic measurements and a stable disclosure button.
- Used [Motion layout](https://motion.dev/docs/react-layout-animations) for the fixed header and selected tabs. The [presence lifecycle](https://motion.dev/docs/react-animate-presence) informed the removal of sequential child replacement.
- Reviewed [Aceternity](https://ui.aceternity.com/) and its [agency template](https://ui.aceternity.com/templates/productized-agency-template) for navigation and asymmetric imagery. No paid source was used. The existing grid, local images and CSS masks covered the use case.
- [Skiper](https://skiper-ui.com/components) and [21st.dev](https://21st.dev/docs) were discovery references only. [Astryx](https://astryx.atmeta.com/components) was reviewed for form and disclosure patterns. Native dialog, select and input controls plus roving tab focus kept localization in the existing components.
- Fontsource variable fonts are bundled at build time. The original assets remain available. The architectural illustration now has 520, 960 and 1672px WebP candidates of approximately 34, 98 and 240 KB. The stock image element keeps static export independent of an image server.
- Oxlint replaced the removed Next lint command. The evaluated typescript-eslint release required TypeScript below 6.1 and this project uses 7.1.2. No forced dependency resolution was used.

## Findings during verification

The first review caught a cramped 320px CTA, double-prefixed Kannada navigation, oversizing from intrinsic preview width, an FAQ icon extending beyond its button, unnecessary contrast reduction on scroll, a missing Kannada icon reference and retained accordion state on mobile reopen. Follow-up checks led to stacking narrow CTAs, normalizing paths once, containing preview width, rotating only the plus, keeping offscreen text at full contrast, declaring the icon in each root and resetting the directory. A reduced-motion test also exposed a paint race with zero-duration animations. Reduced-motion disclosure layout now follows the actual expanded and inert attributes directly in CSS.

## Production verification

- Node 22.23.4, Next 16.3.3, webpack static export. TypeScript and Oxlint passed. See the [build log](review/build.txt). The project uses Next's experimental globalNotFound support to share one static fallback across separate HTML roots.
- The [Playwright suite](../tests/browser-verify.mjs) ran against the exported files via a temporary loopback server and system Chrome. It visited 61 HTML destinations including the English aliases, six legacy service slugs in each route family and 404. It checked canonical page boundaries at 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px in both languages. It saved 18 homepage captures. There were no reported broken internal paths, page exceptions, HTTP failures, hydration errors or horizontal overflow failures.
- In the final run, 102 geometry samples per language showed the same shell and a 35px emblem throughout expansion and return. The 250×58 starting capsule reached 364×430 in English and 364×422 in Kannada. Its bottom and right remained at y=878 and x=1416 in a 1440×900 viewport. No zero-size or transient circle was seen. The report stores width, height, bottom, right, radius and a combined identity, logo and background check per frame.
- Repeated toggles, Escape, outside dismissal, service choice, a short viewport, responsive reflow, active navigation, keyboard previews, mobile accordion and scroll restoration passed. Service switches in both directions, query-only changes, form selection, history, refresh, invalid number rejection, normalization, manual copy fallback, reset, showroom keys, story reversal and FAQ expansion were exercised.
- Twelve axe scans found no violations for the selected WCAG A/AA tags. Each language covered the homepage at 390 and 1440, enquiry, mobile dialog, desktop assistant and services menu.

These are Chrome results, including simulated touch and reduced motion. They do not certify conformance, native keyboard or safe-area behavior, other engines, memory use over long sessions or a specific frame rate. The static 404 is English and the language switch there leads to the Kannada homepage. Language changes reload the document and clear personal inputs. No deployment, external delivery or business verification took place. See [PRODUCT.md](../PRODUCT.md) for the approval checklist.

A supplementary Chrome pass followed the primary navigation links and the first service link in both languages. The same assistant shell persisted on within-language route changes. It hovered and focused 74 content and footer link instances across home, about, overview, audience, process and service pages and checked their rendered contents against their bounds. See the [English hover](review/hover-en.jpg) and [Kannada hover](review/hover-kn.jpg) captures.
