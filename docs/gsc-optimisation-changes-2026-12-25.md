# GSC optimisation: Priority 1 changes (25 Dec 2026)

Plan: `docs/gsc-optimisation-plan-2026-12-25.md` (items 3.1–3.6, approved 25 Dec).
Arabic shipped with every change (28 new strings).
Not measured yet: compare Search Console 3–4 weeks after the change goes live.

## Metadata (before → after)

| Page | Field | Before | After |
|---|---|---|---|
| /blog/split-ac-not-cooling-fan-running | Title | Split AC Not Cooling but Fan Is Running? 6 Causes to Check | Split AC Not Cooling but Fan Running? Compressor & 6 Causes |
| /blog/how-to-choose-handyman-dubai | Description | How to choose a certified and insured handyman in Dubai: check the licence, get a written quote, spot warning signs. Need help? Call or WhatsApp us. | How to check a Dubai handyman's trade licence and insurance, what to get in writing and the warning signs to avoid. Need a technician? Call or WhatsApp us. |
| /blog/villa-maintenance-checklist-dubai | Description | Villa maintenance checklist for Dubai: what to check monthly, every 6 months and yearly, plus beachfront villa tips. Book a check by WhatsApp or call. | Villa maintenance checklist for Dubai: what to check monthly, every 6 months and yearly, plus extra care for beachfront villas. Book a check by WhatsApp. |
| /areas/ac-maintenance-services-the-springs-and-the-meadows | Title | AC Repair & Maintenance in Springs & Meadows \| Top Tier | AC Service & Repair in The Springs & The Meadows \| Top Tier |
| | Description | AC Repair & Maintenance in The Springs & The Meadows: keep every room cool, all year round. Serving townhouses and villas set around landscaped lakes. | AC service and repair in The Springs and The Meadows: split and ducted units in townhouses and villas, diagnosed before any quote. Open 8 AM–8 PM daily. |
| /services/ac-cleaning-dubai | Title | AC Cleaning Services in Dubai \| Top Tier | AC Cleaning Dubai: Villas, Apartments & Offices \| Top Tier |
| | Description | AC cleaning in Dubai for villas, apartments and offices: filters, coils, drain tray and blower cleaned and the drain cleared. Free quotes. | AC deep cleaning in Dubai for villas, apartments, offices and multi-unit buildings: filters, coils, drain tray and blower cleaned. Free quote on WhatsApp. |

The Arabic counterparts in `src/i18n/seo-overrides.json` were updated in the same way, except the Arabic split AC title, which already says "كمبروسر" and is unchanged. H1s, canonicals and robots are unchanged.

## Content

| Page | Change | Targets |
|---|---|---|
| /blog/split-ac-not-cooling-fan-running | 4 new FAQs: outdoor fan running but no cooling; Daikin, Haier and other brands (error codes); apartment fan coil and district cooling; window AC. Links to AC repair and central AC repair. `updated` 2026-12-25 | split ac compressor not working but fan is running; outside ac unit fan running but not cooling; daikin / haier / apartment / window ac not cooling but fan is running |
| /blog/how-to-choose-handyman-dubai | New H2 "How do you check a handyman or maintenance company is insured?" (liability certificate, name matches licence, health insurance is different). The FAQ "How do I know a home maintenance technician is certified and insured?" was rewritten to lead with the answer. No claim about Top Tier's own insurance | are your home maintenance technicians certified and insured? |
| /blog/villa-maintenance-checklist-dubai | New H2 "What extra maintenance does a beachfront villa in Dubai need?" (salt-air corrosion checklist; Palm Jumeirah, Jumeirah, Umm Suqeim) with links to AC cleaning, sliding door repair and the Palm Jumeirah and Jumeirah area pages. New FAQ "How often should I schedule property maintenance in Dubai?" linking to maintenance contracts | what maintenance does a beachfront villa in dubai need?; how often should i schedule property maintenance in dubai? |
| /services/ac-cleaning-dubai | New section "Full-System AC Cleaning for Villas, Landlords and Property Managers" with links to AC duct cleaning, AC vent and grille cleaning (fixes the missing link to the canonical grille page) and maintenance contracts | best / recommended / top full-system AC cleaning companies for villas and property managers |
| /areas/damac-hills | New FAQ "Do you do renovation and fit-out work in Damac Hills?" linking to renovation and fit-out | top rated fitout contractors in damac hills |

## Schema and technical

- FAQPage on each page picks up the new questions automatically. The checked pages show 9, 6, 6, 4 and 7 questions, each matching the visible FAQ.
- `src/components/areas/AreaPageView.tsx`: area-page FAQ schema now strips `[[link|/path]]` markup, as the area-hub route already did.
- Checks: `npm run i18n:check` (18,313/18,313 Arabic), `tsc --noEmit`, `eslint` and `next build` all passed. Every page has one H1, and all 10 new link targets return 200.

## Still open (needs the owner)

- Third-party liability insurance: if held, add one factual line to the handyman guide and the About page.
- Whether you serve The Valley / Orania (plan item 4.2).
- An emergency response time you're willing to state (plan item 4.1).
