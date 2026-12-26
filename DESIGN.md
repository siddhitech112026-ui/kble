# Design System — Kalabhairaveshwara Enterprises (Regal Modern 3.1)

## 1. Design Philosophy
Regal Modern 3.1 pairs the corporate storytelling and conversion clarity inspired by `siddhitech.store` with the restrained motion discipline, fluid typography precision, and sticky navigation craft audited on `peafowlpolymers.com` (documented in [REFERENCE-MOTION-AUDIT.md](file:///home/koushiknayakau/KBLE/docs/REFERENCE-MOTION-AUDIT.md)).

The identity remains distinctly KBL Enterprises: grounded Warm Ivory editorial whitespace, Midnight Navy architectural depth, Royal Gold hairlines, and Heritage Crimson focal CTAs.

## 2. Semantic Color Tokens (`src/app/globals.css`)
| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--kbl-navy` | `#101827` | Primary dark surfaces, showroom, typography on ivory |
| `--kbl-navy-deep` | `#090F1A` | Hero foundation, scrolled header, footer |
| `--kbl-crimson` | `#B51F32` | Primary CTAs, enquiry actions, crest diamond accent |
| `--kbl-gold` | `#C5A059` | Fine borders, dark-mode editorial italic accents, active tabs |
| `--kbl-gold-dark` | `#86672E` | Accessible gold for text & eyebrows on Warm Ivory / Stone |
| `--kbl-ivory` | `#FAF8F3` | Primary light editorial canvas (~60% surface share) |
| `--kbl-stone` | `#E9E4DA` | Alternating tonal sections and subtle divider surfaces |
| `--kbl-slate` | `#475569` | Secondary body copy on light backgrounds |

## 3. Typography System (`src/app/fonts.css` + `src/app/globals.css`)
All fonts are SIL Open Font License (OFL) Google Fonts self-hosted locally in `public/fonts/`:
- **Display Headings (`--font-display`):** `Manrope` (weights `500`, `600`, `700`, `800`)
- **Body & Navigation (`--font-sans`):** `Lato` (weights `400`, `700`) — harmonizing directly with the `Lato Bold` and `Lato Medium` wordmarks inside the KBL SVG logo
- **Editorial Serif Accent (`--font-editorial`):** `Cormorant Garamond` Italic (weights `400`, `500`, `600`) for highlighted phrases (`<em>` / `.kbl-editorial-accent`)
- **Kannada (`--font-kannada`):** `Noto Sans Kannada` (weights `400`, `500`, `600`, `700`)

### Fluid Scale & Script Integrity
- Hero Display (`h1.kbl-hero-title`): `clamp(2.625rem, 6.1vw, 6.25rem)` (~42px mobile up to ~100px wide desktop; `2.2rem` below `375px` to prevent narrow-screen overflow).
- Section Headings (`h2.kbl-h2`): `clamp(2rem, 3.8vw, 3.65rem)`
- Kannada (`[lang="kn"]`): Negative tracking is disabled (`letter-spacing: 0`) and character/word splitting is bypassed (`RevealText`) to preserve complex-script ligatures and vowel signs.

## 4. Brand Logo & Visual Assets
- Retained exact outlined SVG brand assets in `public/brand/` (`kbl-logo.svg`, `kbl-logo-dark.svg`, `kbl-emblem.svg`) featuring the `DejaVu Serif Bold` shield monogram and `Lato` wordmarks. Glyph paths are preserved untouched.
- Logo status remains **proposed modernization pending owner approval**.
- Division imagery in `public/images/` (`architecture.png`, `documentation.jpg`, `construction.jpg`, `finance.jpg`, `automobile.jpg`, `travel.jpg`) is illustrative editorial imagery generated for this demonstration, not enterprise-owned property or fleet photographs.

## 5. Motion & Accessibility Principles
- GSAP (`ScrollTrigger`, `SplitText`) drives page/hero/scroll choreography; Motion (`motion/react`) drives interactive shared-layout UI (`ServiceShowroom` tab underline, `ContactIsland` morphing, `Header` mega-menu & drawer, `FaqAccordion`); CSS drives hover underlines and rolling text.
- Comprehensive `@media (prefers-reduced-motion: reduce)` and `MotionProvider` support disables curtains, parallax, intro overlays, and split-text motion while keeping all content immediately accessible.
- All interactive elements expose keyboard navigation (`Tab`, `Enter`, `Escape`, `ArrowLeft`/`ArrowRight` in showroom tabs) and visible `3px` `#C5A059` focus rings.
