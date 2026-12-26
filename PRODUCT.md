# Product Specification — Kalabhairaveshwara Enterprises

## 1. Business Identity & Scope
- **Legal Name:** Kalabhairaveshwara Enterprises (`ಕಾಲಭೈರವೇಶ್ವರ ಎಂಟರ್‌ಪ್ರೈಸಸ್`)
- **Short Name:** KBL Enterprises
- **Positioning:** Multiple Services. One Trusted Destination.
- **Architecture:** 100% static, frontend-only corporate showcase (`output: 'export'`). Zero backend, zero database, zero authentication, zero marketplace listings, zero payment/booking systems.

## 2. Six Service Divisions
1. **Real Estate & Property** (`real-estate-property`) — buying/selling, residential sites & plots, houses & land, rental & lease assistance.
2. **Registration & Documentation** (`registration-documentation`) — registration assistance, GBA E & A Khata-related assistance, GBA property tax payment assistance, legalization of documents, paper registration.
3. **Construction & Planning** (`construction-planning`) — building construction, construction planning, construction requirement discussions.
4. **Loans & Financial Assistance** (`financial-assistance`) — bank loan assistance, vehicle refinancing (eligibility and approval subject to relevant lender).
5. **Automobile & RTO Services** (`automobile-rto`) — vehicle buying & selling, used cars, commercial vehicles, RTO-related assistance, vehicle insurance enquiries, interstate vehicle permits, vehicle refinancing.
6. **Tours & Travels** (`tours-travels`) — vehicle rental enquiries, travel requirements, 4-hour, 8-hour, and 12-hour packages (availability and conditions subject to confirmation).

## 3. Bilingual Routes & Enquiry Behavior
- English routes: `/`, `/about`, `/services`, `/services/<division>`, `/who-we-serve`, `/process`, `/contact`, `/enquiry`, `/privacy` (plus `/en/...` and short-slug aliases).
- Kannada routes: `/kn`, `/kn/about`, `/kn/services`, `/kn/services/<division>`, `/kn/who-we-serve`, `/kn/process`, `/kn/contact`, `/kn/enquiry`, `/kn/privacy`.
- Enquiry form uses React Hook Form + Zod validation, prepares a formatted summary locally on the visitor's device, never writes personal contact details to `localStorage`, and explicitly states: *"Your enquiry has been prepared for this demonstration. No information has been sent to the enterprise."*

## 4. Items Requiring Owner Confirmation Before Public Release
- [ ] Confirmation of the three listed telephone numbers (`+91 88844 40562`, `+91 88844 40572`, `+91 96867 62491`) and any additional office phone number.
- [ ] Confirmation of a dedicated WhatsApp business number before enabling click-to-chat links.
- [ ] Verified business email address, complete office street address, business hours, and GST/registration details (if applicable).
- [ ] Formal approval of the modernized KBL SVG shield logo and wordmark.
- [ ] Confirmation of the commercial relationship between KBL Enterprises and the adjacent Tours & Travels signboard, including package availability and conditions.
- [ ] Native-language review of all Kannada marketing copy and service terminology (`GBA E & A Khata`, etc.).
- [ ] Removal of `noindex` (`robots: { index: false, follow: false }`) once approved for public launch.

## 5. Regal Flow interaction contract

The primary visitor may be exploring a requirement spanning several divisions or looking for a direct call. Keep both paths visible in both languages. The assistant offers the configured phone links and optional division selection. A division detail page supplies the default. The showroom and hero images illustrate categories only.

Language changes keep the current page, service query and fragment. The English switch target is canonical even when entering through an English alias. Only the division selection is reflected in the URL. A language change starts a fresh form for personal details. Reset clears those fields and keeps the URL selection.

Accept an Indian ten-digit mobile beginning with 6 through 9, optionally prefixed by +91, allowing one space or hyphen after the prefix and between five-digit groups. Normalize to +91 followed by the ten digits. This is a format check. The form does not verify ownership. Copying a prepared summary is an explicit visitor action. No automatic delivery, WhatsApp integration or persistence of contact details is provided.

Keep noindex and complete the owner checklist above before publication.
