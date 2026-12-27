# GSC query optimisation plan: toptiertechservices.com (25 Dec 2026)

**Status: proposal for approval. No website changes have been made.**

Sources:
- Your `Queries.csv` (115 queries) and `Pages.csv` (118 page rows).
- Search Console query + page data for 25 Nov–22 Dec, used to see which page Google ranks for each query.
- A crawl of a local production build of the current `main` branch.
- Live redirect checks.

## 0. Summary

- **The dataset is small.** It has 115 queries, **7 clicks and 1,443 impressions**. The whole site gets about 11,000 impressions a week, so this export covers a short date range or a filtered view. Read the numbers below as direction, not volume.
- **One page carries the dataset.** `/blog/split-ac-not-cooling-fan-running` has 655 impressions (45%) at position 6.5, but a CTR of only 0.9%. It is the biggest quick win.
- **The site is already well optimised technically.** Every target page has a single H1, a self canonical, a "Quick answer" block, an FAQ with valid FAQPage schema, BlogPosting or Service schema, BreadcrumbList, and a LocalBusiness + HomeAndConstructionBusiness entity. Hreflang is en-AE / ar-AE / x-default, and all URLs are in the sitemap. The claude-seo audit on 23 Dec (500 pages) found no broken links, duplicate titles or redirect chains. **No technical fixes are needed.**
- **Many CSV page URLs are old formats** (for example `/services/ac-cleaning/jumeirah` and `/services/renovation-fit-out/damac-hills`). Each one 301s in a single hop to its current page, so nothing needs fixing there. Google is moving the signals across.
- **The real gaps are content mismatches:**
  1. The villa checklist's meta description promises "beachfront villa tips", but the page has none, while it ranks 3.9 for "what maintenance does a beachfront villa in Dubai need?".
  2. The handyman guide's title says "Certified, Insured", but the page never mentions insurance. It ranks 3.7 for "are your home maintenance technicians certified and insured?" with 0 clicks out of 89 impressions.
  3. The split AC post doesn't cover the "outdoor fan runs but no cooling", brand (Daikin, Haier), window AC or apartment fan coil variants that appear in the queries.
  4. The Springs & Meadows AC page has a weak meta description, while it ranks 2–4 for "ac service and repair in springs & meadows".
- **30 queries are excluded** as irrelevant (section 5).

## 1. Keyword clusters

| # | Cluster | Queries | Impr. | Clicks | Avg pos. range | Intent | Verdict |
|---|---|---|---|---|---|---|---|
| A | Split AC: fan runs, no cooling / compressor not starting | 10 | 655 | 6 | 6.5–21.5 | Informational → repair | **P1** |
| E | "Best / top / recommended" AC, vent and duct cleaning companies | 11 | 207 | 0 | 1–30 | Commercial (AI-style fan-out queries) | **P1** |
| C | Water heater leaking from the bottom | 32 | 163 | 0 | 1–51 | Informational (mostly global) | No change (see 4.9) |
| D | Are technicians certified and insured? | 1 | 97 | 0 | 3.7 | Trust / commercial | **P1** |
| F | Dubai communities (Springs & Meadows, Damac Hills, Orania at The Valley, Arabian Ranches, Palm, JLT) | 5 + 3 | 197 | 1 | 2–30 | Local commercial | **P1 / P2** |
| G | Property, villa, apartment and commercial maintenance questions | 5 | 76 | 0 | 3.9–31 | Commercial + AEO | **P1 / P2** |
| B | Split AC leaking water | 11 | 27 | 0 | 1–46 | Informational → repair | No change (page already complete) |
| H | Move-out painting rules | 2 | 2 | 0 | 2–7 | Informational | No change (already ranks 2–7) |
| — | Other single queries (false ceiling, pool, door scratches, leak monitoring, furniture assembly) | ~13 | ~70 | 0 | 3–49 | Mixed | P2 / P3 or no change |
| X | Irrelevant or no action | 30 | ~60 | 0 | — | — | **Excluded** |

Many queries read like AI Mode or ChatGPT "fan-out" queries rather than typed searches. Examples: "recommended ac cleaning companies for property managers in dubai", "top rated fitout contractors in damac hills area (city: dubai)" and "is there a service that watches for leaks in a palm jumeirah villa while i am away?". They rank 3–7 with almost no clicks because the user reads an AI answer. What wins these is being **named and cited in the answer**: a direct, factual paragraph that matches the question, which is the AEO/GEO work below.

## 2. Keyword-to-URL mapping

| Cluster | Primary query | Secondary queries | Target URL | Intent | Priority |
|---|---|---|---|---|---|
| A | split ac not cooling but fan is running (479 impr, pos 6.8) | split ac compressor not working but fan is running; why is my ac not cooling but fan is running; window / daikin / haier / apartment AC not cooling but fan is running; outside ac unit fan running but not cooling | `/blog/split-ac-not-cooling-fan-running` | Informational → repair | **P1** |
| D | are your home maintenance technicians certified and insured? (97, pos 4.8) | — | `/blog/how-to-choose-handyman-dubai` | Trust | **P1** |
| F | ac service and repair in springs & meadows (36, pos 3.1) | — | `/areas/ac-maintenance-services-the-springs-and-the-meadows` (old URLs 301 here) | Local transactional | **P1** |
| G | what maintenance does a beachfront villa in dubai need? (9, pos 3.9) | how often should i schedule property maintenance in dubai? (pos 18) | `/blog/villa-maintenance-checklist-dubai` | Informational / AEO | **P1** |
| E | recommended ac cleaning companies for property managers in dubai (37, pos 5.4) | best ac cleaning companies for villas in dubai; top full system ac deep cleaning companies in dubai; where can i book a thorough air conditioning system cleaning? | `/services/ac-cleaning-dubai` | Commercial | **P1** |
| E | top ac vent and grill cleaning companies in dubai (25, pos 5.2) | — | `/services/ac-diffuser-grille-cleaning-dubai` (canonical); `/services/ac-cleaning-dubai` should link to it | Commercial | **P1** (link only) |
| F | top rated fitout contractors in damac hills area (46, pos 4.6) | — | `/areas/damac-hills` (old renovation URL 301s here) → links to `/services/renovation-fit-out-dubai` | Local commercial | **P1** |
| G | do you offer emergency home repair services in dubai? (20, pos 22.5) | — | `/services/urgent-repairs-dubai` | Transactional | **P2** |
| E/F | ac duct cleaning services orania at the valley (100, pos 23.9) | best ac duct cleaning services for villas in dubai; affordable ac duct deep cleaning uae; expert ac duct cleaning near me | `/services/ac-duct-cleaning-dubai` | Local commercial | **P2: needs your answer** (do you serve The Valley?) |
| G | apartment building maintenance and repair services dubai uae (29, pos 31) | — | `/services/apartment-maintenance-dubai` | Commercial | P3 |
| G | who are the top companies for managing large-scale commercial property maintenance? (13, pos 7.3) | — | `/services/commercial-maintenance-dubai` | Commercial | P3 (page already 3,800 words with AMC and PPM sections) |
| — | false ceiling design and installation services in dubai (14, pos 31) | false ceiling & light partitions installation | `/services/false-ceiling-design-installation-dubai` | Commercial | P3 |
| — | is there a service that watches for leaks in a palm jumeirah villa while i am away? (6, pos 5) | who provides water leak detection and monitoring for apartments in dubai? | `/blog/leaving-home-empty-holidays-dubai` (already has "Can someone check the property while you are away?") | AEO | No change |
| B | water leaking from indoor unit of split ac | my split ac is leaking water from the front; why is my air conditioner leaking water inside the apartment | `/blog/split-ac-leaking-water-indoor-unit` (11 FAQs already cover every variant) | Informational | No change |
| C | hot water heater leaking from bottom how long will it last | 31 other "leaking from the bottom" variants | `/blog/water-heater-leaking-from-bottom` (4,500 words, 15 FAQs already cover every variant) | Informational | No change |
| H | do tenants have to paint when moving out | is tenant responsible for painting when they move out | `/blog/move-out-painting-dubai` (pos 2–7) | Informational | No change |
| — | scratch removal under door handles (3 queries, pos 4.8–10) | — | `/services/marks-scuff-touch-ups-dubai` / `/services/door-handles-latches-hinges-dubai` | Commercial | No change (10 impressions) |
| — | setup assembly of self-standing furniture company in dubai | — | Excluded: company-formation intent (see section 5) | — | — |

**Cannibalisation check.** Only one real overlap shows up:
- **Vent and grille cleaning:** `/services/ac-cleaning-dubai` ranks 3.6 and `/services/ac-diffuser-grille-cleaning-dubai` ranks 2.6 for the same query. The AC cleaning page doesn't link to the grille page. Fix: keep the grille page as the canonical target and add one contextual link from the AC cleaning page. Don't add vent wording to the AC cleaning page.
- **"Best AC cleaning companies for villas":** this query also hits the old `/services/ac-cleaning/jumeirah`, which 301s to the Jumeirah area hub. That traffic will consolidate on its own, so I'd leave the redirect as it is: changing a live redirect target causes more churn than it gains.

## 3. Proposed changes (Priority 1)

New English text gets Arabic in the same change, per the repo rules. Where the SEO dashboard already sets a page's title or description in `src/i18n/seo-overrides.json`, I'll change that entry rather than the data file, so the two don't conflict.

### 3.1 `/blog/split-ac-not-cooling-fan-running`: 655 impressions, pos 6.5, CTR 0.9%

| | Current | Proposed |
|---|---|---|
| Title (override) | Split AC Not Cooling but Fan Is Running? 6 Causes to Check | **Split AC Not Cooling but Fan Running? Compressor & 6 Causes** (59) |
| Description | Fan running but no cold air? The compressor usually isn't starting. 6 common causes, from a bad capacitor to low gas, safe checks and when to call a technician. | Keep: it already answers the question and is the right length. |
| H1 | Split AC Not Cooling but the Fan Is Running: What It Means | Keep |

Why change the title: "compressor not working but fan is running" is the second query (135 impressions), and the current title doesn't say "compressor". Google shows jump links to `#quick-answer` and the causes section, so the content is already being used in snippets. The title is the lever for the click.

New FAQ answers (40–60 word direct answer first, then detail, then the AC repair link):
1. **"The outdoor unit fan is running but the AC still isn't cooling. Why?"** The compressor isn't starting while the fan does. The usual causes are a failed compressor capacitor, a contactor fault or low refrigerant. This is a technician job because it involves the live outdoor unit.
2. **"Is it different for Daikin, Haier or other brands?"** The causes are the same. Inverter units usually flash an error code on the indoor unit or remote, so note the code and the model before you call.
3. **"My apartment AC isn't cooling but the fan is running. Is it the same problem?"** Many Dubai apartments use fan coil units on chilled water or district cooling, not split units. If so, the cause is often the chilled-water valve, the thermostat or the building's supply, not a compressor. This links to the apartment AC guidance.
4. **"What about a window AC?"** The same compressor, capacitor and coil causes apply, but everything is in one box.

### 3.2 `/blog/how-to-choose-handyman-dubai`: 97 impressions, pos 3.7, 0 clicks

- The title promises "Certified, Insured", but the page has no insurance content. Add an H2, **"How do you check a handyman or maintenance company is insured?"**. It would tell readers to ask for the third-party (public) liability insurance certificate and check that the insured name matches the trade licence. It would also note that Dubai employers must provide health insurance for their staff, which is a different thing from cover for damage in your home.
- Update the FAQ answer "How do I know a home maintenance technician is certified and insured?" to lead with a 40–60 word direct answer.
- Description (155): "How to check a Dubai handyman's trade licence and insurance, what to get in writing and the warning signs to avoid. Need a technician? Call or WhatsApp us."
- **Needs your input:** does Top Tier hold third-party liability insurance? If yes, I'll add one factual line ("Top Tier Technical Services LLC holds trade licence 1381823 and [insurance type]") to this post and the About page. That line is what answers "are **your** technicians insured?". Without it, I'll add only the general advice.

### 3.3 `/areas/ac-maintenance-services-the-springs-and-the-meadows`: pos 2–4, 0 clicks

| | Current | Proposed |
|---|---|---|
| Title | AC Repair & Maintenance in Springs & Meadows \| Top Tier | **AC Service & Repair in The Springs & The Meadows** (48; matches the query wording) |
| Description | AC Repair & Maintenance in The Springs & The Meadows: keep every room cool, all year round. Serving townhouses and villas set around landscaped lakes. | **AC service and repair in The Springs and The Meadows: split and ducted units in townhouses and villas, diagnosed before any quote. Open 8 AM–8 PM daily.** (152) |

The page content is already area-specific (5 local FAQs), so only the metadata changes.

### 3.4 `/blog/villa-maintenance-checklist-dubai`: beachfront pos 3.9; "how often" pos 18

- Add an H2, **"What extra maintenance does a beachfront villa in Dubai need?"**, which the description already promises. Content:
  - Salt air corrodes AC outdoor coils, metal railings, light fittings and aluminium window and door tracks faster than inland.
  - Wash outdoor AC coils more often and check for corrosion on the fins.
  - Inspect railings and fixings, and clean sand from sliding door tracks and drains.
  - Check window and door sealants.
  - Communities: Palm Jumeirah, Jumeirah, Jumeirah Bay and Pearl Jumeirah, linking to the Palm Jumeirah and Jumeirah area pages, sliding door repair and AC cleaning.
- Add an FAQ, **"How often should I schedule property maintenance in Dubai?"**, with a direct answer: a short monthly check, a full AC service once or twice a year (before summer), water tanks every six months, and a yearly inspection. It links to maintenance contracts.
- Description: "Villa maintenance checklist for Dubai: what to check monthly, every 6 months and yearly, plus extra care for beachfront villas. Book a check by WhatsApp." (153)

### 3.5 `/services/ac-cleaning-dubai`: AI-style "best/top companies" queries at pos 3.6–7.3

| | Current | Proposed |
|---|---|---|
| Title | AC Cleaning Services in Dubai \| Top Tier | **AC Cleaning Dubai: Villas, Apartments & Offices \| Top Tier** (58) |
| Description | AC cleaning in Dubai for villas, apartments and offices: filters, coils, drain tray and blower cleaned and the drain cleared. Free quotes. | **AC deep cleaning in Dubai for villas, apartments, offices and multi-unit buildings: filters, coils, drain tray and blower cleaned. Free quote on WhatsApp.** (154) |

- Add an H2, **"Full-system AC cleaning for villas, landlords and property managers"**. Content:
  - What a full-system clean covers: indoor units, outdoor units and drain lines, and when to add duct cleaning (link) or vent and grille cleaning (link). The grille link also resolves the cannibalisation in section 2.
  - For villas: every unit, ducted and split, in one visit.
  - For property managers: several units per visit, scheduled before summer, or added to a maintenance contract. All of these claims are already on the page. No new promises.

### 3.6 `/areas/damac-hills`: "top rated fitout contractors in damac hills" pos 4.6

- Add an FAQ, **"Do you do renovation and fit-out work in Damac Hills?"**:
  - Yes, for kitchens, bathrooms, flooring, gypsum ceilings, painting and joinery in villas and apartments. I'll confirm the list against the renovation page before writing it.
  - Alterations usually need approval from the community management before work starts, and we tell you what needs approval when we quote. This mirrors the existing Dubai Hills FAQ.
  - It links to `/services/renovation-fit-out-dubai`.
- No new page. Renovation in Damac Hills has no hand-written local guide, so the repo rules don't allow a renovation + Damac Hills page.

## 4. Priority 2–3 and no-change items

| # | URL | Proposal |
|---|---|---|
| 4.1 | `/services/urgent-repairs-dubai` (pos 15–22) | Add an FAQ, "Do you offer emergency home repairs in Dubai?", with an honest answer: open 8 AM–8 PM every day, call or WhatsApp a photo, get isolation advice while you wait. **No response-time promise** until you confirm one. |
| 4.2 | `/services/ac-duct-cleaning-dubai` (Orania at The Valley, pos 24–30) | **Needs your answer:** do you take jobs in The Valley (Emaar, off Al Ain Road)? If yes, add it to the page's "Where we provide AC duct cleaning" list. No new page. |
| 4.3 | `/services/apartment-maintenance-dubai` (pos 18–31) | Optional: one sentence on building-level work (common areas, multiple units) if you take such jobs. |
| 4.4 | `/services/commercial-maintenance-dubai` (pos 7.3) | No change: the page already covers AMC, PPM and multi-site work. |
| 4.5 | `/services/false-ceiling-design-installation-dubai` (pos 22–39) | No change now: 16 impressions. Revisit if impressions grow. |
| 4.6 | `/services/ac-diffuser-grille-cleaning-dubai` (pos 2.6) | No change: it gains from the new link in 3.5. |
| 4.7 | `/blog/split-ac-leaking-water-indoor-unit` | No change: 11 FAQs already cover every query variant. |
| 4.8 | `/blog/move-out-painting-dubai` | No change: it already ranks 2–7. |
| 4.9 | `/blog/water-heater-leaking-from-bottom` (32 queries, pos 10–51) | No change. The page already answers every variant. Most of these queries are global (US brands, US cities, French) and won't become Dubai bookings, so more text here would be keyword padding. |

## 5. Excluded queries (30)

| Query (abridged) | Reason |
|---|---|
| تركيب كاميرات المراقبة … شركة تيجورى كام | Another company's brand name |
| in berthoud, co, my water heater is leaking …; hot water heater replacement & repair in national city | US locations |
| chauffe-eau qui fuit par le bas que faire | French; outside the market |
| setup assembly of self-standing furniture company in dubai; setup repair of furniture and home business in dubai; setup repair of household appliances business in dubai | Business-setup (trade licence activity) intent, not customers |
| مكاتب تكييف مجاني للإيجار في أبراج بحيرات الجميرا; صيانة مجانية لشقق 1 غرف نوم للإيجار في دبي | Property-rental searches ("free AC / free maintenance" in a rental listing) |
| which appliance brand has the most reliable service network…; which refrigerator and washing machine brands…; best home appliance brands for after-sales service; what warranty and support options exist for ovens | Appliance purchase comparisons; the site doesn't sell appliances |
| ما العلامات التجارية لبلاط أرضيات الحمامات … | Tile brand shortlist; would need brand claims you haven't approved |
| "no heating/no cooling" service call for a split system heat pump … | HVAC exam question |
| #ac repair #ac installation … #toshiba … | Hashtag spam |
| who can i get to do this for me | No topic |
| how much to dip and strip a door | US furniture-stripping service |
| where can i take an area rug to be cleaned | Drop-off intent; the site offers on-site cleaning only |
| pipeline cleaning services near dubai comparison | Industrial pipeline cleaning |
| professional metal surface cleaning and finishing in dubai | Industrial finishing |
| best pest control for bed bugs in dubai; best move in deep cleaning services in dubai | Relevant, but positions 47–62 with 3–6 impressions. Not worth content now |
| ac service duct cleaning tetechnical service paint plumber handyman | Garbled brand-style search; the homepage already covers it |
| حماية المنزل من الرطوبة عند السفر في دبي (2 variants); أسباب رجوع مياه الصرف من البالوعات … | Already answered by existing Arabic posts (leaving home empty; floor drain smell). No change |
| plastic doors and windows replacement service in uae; residential glass door installation and repair services dubai | UPVC replacement isn't a listed service. Glass door repair is covered by the sliding door page (1–3 impressions). No change |

## 6. Implementation plan (after approval)

| Step | Work | Files |
|---|---|---|
| 1 | Titles and descriptions for 3.1, 3.2, 3.3, 3.4 and 3.5 | `src/i18n/seo-overrides.json` (pages it already covers) or the page's data file |
| 2 | New sections and FAQs for 3.1, 3.2, 3.4, 3.5, 3.6 and 4.1 | `src/lib/blog-data.ts`, `src/lib/service-extras.ts` / `services-data.ts`, `src/lib/area-pages.ts` |
| 3 | Contextual links: AC cleaning → vent and grille cleaning and duct cleaning; villa checklist → Palm / Jumeirah area pages, sliding door repair, AC cleaning; Damac Hills → renovation | Same files |
| 4 | Arabic translations for every new string | `npm run i18n:todo` → translate → `i18n:merge` |
| 5 | Checks: `npm run i18n:check`, `npx tsc --noEmit`, build, FAQ schema matches the visible text, one H1 per page | — |
| 6 | Commit to `claude/keen-euler-hicesh` with a before/after record of every title, description and section. You merge; then resubmit (sitemap + IndexNow + manual indexing list) | `docs/` change log |

Schema needs no new types. The new FAQs appear in the existing FAQPage blocks automatically, and the LocalBusiness / HomeAndConstructionBusiness entity, Service, BlogPosting and BreadcrumbList are already in place. Nothing in this plan adds ratings, prices, response times or credentials.

## 7. Questions for you

1. **Insurance:** does Top Tier hold third-party liability insurance? (Changes 3.2 from general advice into a direct answer about Top Tier.)
2. **The Valley:** do you take jobs in The Valley / Orania? (Item 4.2.)
3. **Emergency response:** is there a response time you're willing to state? (Item 4.1; otherwise it stays as hours only.)
4. **SEO dashboard:** the automated dashboard is changing titles on `main` right now. Should my title changes go through `seo-overrides.json` as well (recommended, so the dashboard sees them), or should the dashboard stop managing these five pages?

Nothing here promises ranking, click or AI-citation gains. Measure in Search Console 3–4 weeks after the change goes live.
