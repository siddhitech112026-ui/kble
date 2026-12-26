# Kalabhairaveshwara Enterprises — Regal Flow 5.1

A static, frontend-only bilingual (English & Kannada) corporate showcase for **Kalabhairaveshwara Enterprises** (`KBL Enterprises`).

## Getting Started

- **Node.js:** v22 LTS (verified on `v22.23.4`)
- **Install dependencies:** `npm ci`
- **Development server:** `npm run dev`
- **Typecheck:** `npm run typecheck`
- **Production static build:** `npm run build` (generates static HTML/CSS/JS in `out/`)

Run `npm run lint` and `npm run typecheck`. After building, install Chromium with `npx playwright install chromium` or set `CHROME_PATH` to an existing Chrome executable. Run `npm run verify` to serve `out/` temporarily on loopback and execute the 61-route, 16-viewport (`320px`–`1920px`, EN/KN) Playwright + axe-core verification suite (reports to `test-results/regal`). Configure the static host to resolve clean paths to `.html` files and serve `404.html` for missing pages. Local review docs and captures under `docs/` are retained locally and excluded from Git via `.gitignore`. No deployment is included.

## Implemented Architecture

- **Framework:** Next.js 16 App Router (`output: 'export'`, `images: { unoptimized: true }`), React 19, TypeScript, Tailwind CSS v4
- **Motion & Choreography:** GSAP (`gsap`, `@gsap/react`, `ScrollTrigger`, `SplitText`, `DrawSVGPlugin`) + `motion` (`motion/react`), with capability-aware adaptive profiles (`full` | `adaptive` | `reduced`) across mobile, tablet, and desktop
- **Navigation & Surfaces:** Split Island Navigation (`1024px+` when EN/KN fit cleanly), extended tablet header (`600px–1023px`) with visible Enquiry CTA, trigger-origin editorial mobile dialog + measured accordion, and persistent measured KBL Fluid Assist Dynamic Island clamped against `visualViewport`
- **Forms & Validation:** `react-hook-form`, `@hookform/resolvers/zod`, `zod` (client-side local enquiry summary preparation only; no transmission and no `localStorage` persistence of personal details)
- **Icons:** `lucide-react`
- **Localization:** Static English (`/`, `/about`, `/services/...`, `/privacy`) and Kannada (`/kn`, `/kn/about`, `/kn/services/...`, `/kn/privacy`) routes with active-route language switching
- **Project Skills:** Project-local `.agents/skills/` (`karpathy-guidelines`, `impeccable`, `unslop`)

## Attribution & Design References

- **Reference Audits:** Motion and typography analysis of `peafowlpolymers.com` and corporate storytelling analysis of `siddhitech.store` (desktop, tablet, and mobile).
- **Fonts:** SIL Open Font License Google Fonts (`Outfit`, `Inter`, `Noto Sans Kannada`) bundled via `@fontsource-variable/*`.
- **Brand Kit:** Existing outlined SVG assets in `public/brand/` (`kbl-logo.svg`, `kbl-logo-dark.svg`, `kbl-emblem.svg`) preserved intact.
- **Imagery:** Illustrative editorial visuals in `public/images/` (`architecture.*`, `documentation.*`, `construction.*`, `finance.*`, `automobile.*`, `travel.*`) are generated demonstration visuals, not photographs of enterprise properties or fleet.
- **UI Patterns & Engineering Principles:** Inspired by Cult UI Dynamic Island (implemented locally using measured `motion` geometry), Aceternity/Skiper-style editorial grids and masked reveals, Karpathy engineering simplicity, and Impeccable/Unslop review standards. No external paid template code or third-party registry boilerplate was copied.

## Owner Confirmation Required Before Public Launch

1. Confirm listed contact details (telephone numbers, email address, and office address in `src/config/business.ts`) and confirm a primary WhatsApp number.
2. Approve the modernized KBL SVG logo mark and confirm the relationship with any adjacent travel business branding, including 4/8/12-hour package availability and terms.
3. Conduct native-language review of all Kannada translations.
4. Remove `robots: { index: false, follow: false }` (`noindex`) once content is approved for indexing.
