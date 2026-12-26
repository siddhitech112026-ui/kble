# Kalabhairaveshwara Enterprises — Regal Flow 4.1

A static, frontend-only bilingual (English & Kannada) corporate showcase for **Kalabhairaveshwara Enterprises** (`KBL Enterprises`).

## Getting Started

- **Node.js:** v22 LTS (verified on `v22.23.4`)
- **Install dependencies:** `npm ci`
- **Development server:** `npm run dev`
- **Typecheck:** `npm run typecheck`
- **Production static build:** `npm run build` (generates static HTML/CSS/JS in `out/`)

Run `npm run lint` and `npm run typecheck`. After building, install Chromium with `npx playwright install chromium` or set `CHROME_PATH` to an existing Chrome executable. Run `npm run verify` to serve the export temporarily on loopback. Results go to `test-results/regal`. Configure the static host to resolve clean paths to .html files and serve 404.html for missing pages. No deployment is included.

See [Regal Flow review](docs/REGAL-REVIEW.md) for baseline captures, component decisions and verification limits.

## Implemented Architecture

- **Framework:** Next.js 16 App Router (`output: 'export'`, `images: { unoptimized: true }`), React 19, TypeScript, Tailwind CSS v4
- **Motion & Choreography:** GSAP (`gsap`, `@gsap/react`, `ScrollTrigger`) + `motion` (`motion/react`)
- **Forms & Validation:** `react-hook-form`, `@hookform/resolvers/zod`, `zod` (client-side local enquiry summary preparation only; no transmission and no `localStorage` persistence of personal details)
- **Icons:** `lucide-react`
- **Localization:** Static English (`/`, `/about`, `/services/...`, `/privacy`) and Kannada (`/kn`, `/kn/about`, `/kn/services/...`, `/kn/privacy`) routes with active-route language switching

## Attribution & Design References

- **Reference Audits:** Motion and typography analysis of `peafowlpolymers.com` and corporate storytelling analysis of `siddhitech.store` are documented in [`docs/REFERENCE-MOTION-AUDIT.md`](docs/REFERENCE-MOTION-AUDIT.md).
- **Fonts:** SIL Open Font License Google Fonts (`Outfit`, `Inter`, `Noto Sans Kannada`) bundled by Fontsource.
- **Brand Kit:** Existing outlined SVG assets in `public/brand/` (`kbl-logo.svg`, `kbl-logo-dark.svg`, `kbl-emblem.svg`) preserved intact.
- **Imagery:** Illustrative editorial visuals in `public/images/` (`architecture.png`, `documentation.jpg`, `construction.jpg`, `finance.jpg`, `automobile.jpg`, `travel.jpg`) are generated demonstration visuals, not photographs of enterprise properties or fleet.
- **UI Patterns & Engineering Principles:** Inspired by Cult UI Dynamic Island (implemented locally using measured `motion` geometry), Aceternity/Skiper-style editorial grids and masked reveals, Karpathy engineering simplicity, and Impeccable/Unslop review standards. No external paid template code or third-party registry boilerplate was copied.

## Owner Confirmation Required Before Public Launch

1. Confirm all listed telephone numbers (`+91 88844 40562`, `+91 88844 40572`, `+91 96867 62491`) and confirm a primary WhatsApp number.
2. Provide verified business email, office address, business hours, and registration details if desired.
3. Approve the modernized KBL SVG logo mark and confirm the relationship with the adjacent travel business signboard, including 4/8/12-hour package availability and terms.
4. Conduct native-language review of all Kannada translations.
5. Remove `robots: { index: false, follow: false }` (`noindex`) once content is approved for indexing.
