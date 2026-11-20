# Local SEO expansion: service × area audit (20 Nov 2026)

Scope: toptiertechservices.com, English and Arabic. Goal: add service + area pages only
where there is evidence people search for that service in that area, and keep every
page from competing with the main `/services/<service>-dubai` page.

## Data sources

| Source | What it gave | Limits |
| --- | --- | --- |
| Google Search Console (`sc-domain:toptiertechservices.com`, via Windsor) | Queries with ≥3 impressions, 20 May – 19 Nov 2026, matched to service × area | Only shows demand where the site already appears |
| Ubersuggest keyword overview, UAE (location 2784) | Monthly search volume for "[service] [area]" keywords | Rounded; 0 means "below the tool's threshold", not "nobody searches" |
| Ahrefs | Not available on the current plan | — |

Volumes below are Ubersuggest UAE monthly volumes. Any demand marked **unverified** has
no figure from either source; no number has been estimated or invented.

## 1. Inventory (before this change)

- **48 services**, each with a one-level URL `/services/<service>-dubai`.
- **44 areas** on `/areas`: 43 area pages (`/areas/<area>`) plus the Meydan hub. 21
  "legacy" areas can have service + area pages; the 22 areas added in November have an
  area page only (`ADDED_AREAS`).
- **3 area hubs**: Meydan maintenance, Downtown Dubai maintenance, painting on Palm Jumeirah.
- **59 service + area pages** (`/areas/<service>-services-<area>`), across 9 services:

| Service | Areas with a page |
| --- | --- |
| AC maintenance & repair | Dubai Marina, JBR, Business Bay, JVC, Arabian Ranches, Dubai Hills Estate, Al Barsha, Mirdif, JLT, Springs & Meadows, Emirates Hills, Dubai Silicon Oasis (Downtown → hub) |
| AC duct cleaning | Arabian Ranches, Dubai Hills Estate, Al Barsha, Al Barari, Motor City |
| Painting | Dubai Marina, Dubai Hills Estate, Al Barsha, Jumeirah (Palm → hub) |
| Water tank cleaning | Arabian Ranches, Mirdif |
| Swimming pool maintenance | JVC, Arabian Ranches, Dubai Hills Estate, Al Barsha, Mirdif, Springs & Meadows, Emirates Hills, Palm Jumeirah, Jumeirah |
| Villa maintenance | Arabian Ranches, Dubai Hills Estate, Mirdif, Springs & Meadows, Emirates Hills, Palm Jumeirah, Al Barari, Motor City, DAMAC Hills, Jumeirah |
| Apartment maintenance | Dubai Marina, Business Bay, JVC, Al Barsha, JLT, DAMAC Hills (Downtown → hub) |
| Handyman | Dubai Marina, JVC, Arabian Ranches, Dubai Hills Estate, Al Barsha, Mirdif |
| Leak detection | Palm Jumeirah, Jumeirah |

## 2. Keyword-to-URL map (verified demand)

| Keyword | UAE vol. | GSC (impr. / pos.) | Target URL | Status |
| --- | --- | --- | --- | --- |
| pest control international city | 260 | — | /areas/pest-control-services-international-city | **New** |
| pest control deira | 110 | — | /areas/pest-control-services-deira | **New** |
| pest control jvc | 70 | — | /areas/pest-control-services-jumeirah-village-circle | **New** |
| pest control al barsha | 70 | — | /areas/pest-control-services-al-barsha | **New** |
| pest control dubai marina | 40 | — | /areas/pest-control-services-dubai-marina | **New** |
| pest control business bay | 30 | — | /areas/pest-control-services-business-bay | **New** |
| ac repair jvc | 210 | — | /areas/ac-maintenance-services-jumeirah-village-circle | Existing |
| ac repair dubai marina | 70 | — | /areas/ac-maintenance-services-dubai-marina | Existing |
| ac repair international city | 50 | 26 impr. | /areas/ac-maintenance-services-international-city | **New** |
| ac repair al barsha | 50 | — | /areas/ac-maintenance-services-al-barsha | Existing |
| ac repair palm jumeirah | 50 | 155 impr. / 35.8 | /areas/ac-maintenance-services-palm-jumeirah | **New** |
| ac repair deira | 30 | — | /areas/ac-maintenance-services-deira | **New** |
| ac maintenance al barari | unverified vol. | 57 impr. / 10.7 | /areas/ac-maintenance-services-al-barari | **New** |
| ac repair jlt / business bay | 20 / 10 | — | existing AC pages | Existing |
| plumber jvc | 40 | — | /areas/plumbing-services-jumeirah-village-circle | **New** |
| plumber dubai marina | 30 | — | /areas/plumbing-services-dubai-marina | **New** |
| plumber international city | 30 | — | /areas/plumbing-services-international-city | **New** |
| handyman jvc | 40 | — | /areas/handyman-services-jumeirah-village-circle | Existing |
| electrician dubai marina / international city | 10 / 10 | — | /services/electrical-dubai | Priority 2 |
| ac cleaning jlt / palm / jbr / jvc | 0 (UAE) | 27 / 27 / 18 / 16 impr. | existing or new AC maintenance page for the area | Covered (no separate page) |

## 3. Cannibalisation risks and how they are handled

| Risk | Handling |
| --- | --- |
| Area page vs main Dubai page for "[service] dubai" | Area page titles name the area and never "Dubai"; each area page links to the main service page, and the main page's coverage chips link to the area pages. No canonical to the Dubai page and no noindex. |
| AC cleaning vs AC maintenance for the same area | One page per area (AC maintenance). "AC cleaning [area]" demand is shown only in Search Console and is small; a second page would split it. |
| Pool pages in apartment districts (JBR, JLT, Marina had 63/58 GSC impressions) | Not created: pools there belong to the building, so a page would make promises we can't keep. |
| Villa maintenance pages vs "villa maintenance dubai" | Unchanged in this batch. Recommendation in §6. |
| Area page (`/areas/<area>`) vs service + area pages | The area page is a directory: it links to each local page with "{service} in {area}" and does not repeat their content. |

## 4. Opportunity list with priority

Score = demand (verified volume/impressions) × fit (the service is really offered there,
and the area has something specific to say) × no existing page.

| Priority | Pairs | Decision |
| --- | --- | --- |
| **1: built now** | Pest control × International City, Deira, JVC, Al Barsha, Dubai Marina, Business Bay · AC repair × Palm Jumeirah, International City, Deira, Al Barari · Plumbing × JVC, International City, Dubai Marina | 13 new pages (this change) |
| **2: next batch, needs owner input** | Electrical × Dubai Marina, International City (10 each) · Villa maintenance × Al Barsha (GSC 14 impr., pos. 2.5), Jumeirah Park (15 impr.) · Leak detection × Springs (22 impr., pos. 15) · Carpentry × International City (15 impr., pos. 8.3) · Deep cleaning × Mirdif (30 impr.) · Renovation × Al Barari (29 impr.) | Build when the owner confirms the service is actively sold there. Jumeirah Park is in `ADDED_AREAS` and would need its guide first. |
| **3: covered by the main page** | Plumbing, electrical, painting, carpentry, tiling, waterproofing, gypsum, locksmith, appliance repair, curtains, CCTV, glass, epoxy, the painting sub-services × most areas | Ubersuggest shows 0 for every pair checked (e.g. "painting services business bay", "painters jvc", "plumber business bay / jlt / al barsha / deira / mirdif / bur dubai", "electrician jvc / al barsha"). Demand is unverified; the area pages link to the Dubai pages instead. |

## 5. Pages intentionally not created

- AC cleaning × any area: would split the AC maintenance area pages (see §3).
- Swimming pool × JBR, JLT, Dubai Marina: building-managed pools.
- Villa services × apartment-only areas, and apartment services × villa-only areas.
- Every pair with 0 Ubersuggest volume and no Search Console impressions (Priority 3).
- Any pair in the 22 `ADDED_AREAS`: those area pages are a month old; let them index first.
- Umbrella and topic pages (property maintenance, AC installation, drain cleaning,
  emergency, holiday homes, move-in/out, furniture assembly): no area variants by design.

## 6. What changed (implementation)

**New URLs (13, English + Arabic):**

- `/areas/pest-control-services-{international-city, deira, jumeirah-village-circle, al-barsha, dubai-marina, business-bay}`
- `/areas/ac-maintenance-services-{palm-jumeirah, international-city, deira, al-barari}`
- `/areas/plumbing-services-{jumeirah-village-circle, international-city, dubai-marina}`
- Arabic: `/ar/المناطق/<service>-في-<area>` (e.g. `/ar/المناطق/مكافحة-الحشرات-في-ديرة`)

Each has its own hand-written guide in `src/lib/area-content.ts` (title, quick answer,
three paragraphs, two FAQs, meta description) about how the work differs in that area
(building type, who is responsible, timing, common faults). Nothing invented: no
projects, reviews, clients, approvals, warranties, certifications, statistics or offices.

**Redirects:** none added. The old URLs for these 13 pairs (`/services/<service>/<area>`,
`/services/<service>-dubai/<area>`) used to 301 to the Dubai page; they now 301 to the
new local page (same mechanism as the existing pages). Pairs still excluded keep
redirecting to the Dubai page.

**Updated pages:**

- Area pages (`/areas/<area>`): split into "Our Services in {area}" (local pages, labelled
  "{service} in {area}") and "More Services Available in {area}" (labelled "{service} in
  Dubai", since they open the Dubai-wide page). Before, every link said "in {area}" even
  when it went to the Dubai page. The `OfferCatalog` schema uses the same names.
- Service + area pages: breadcrumbs are now Home → Areas We Cover → {area} → {service}
  (visible and `BreadcrumbList`).
- `/services`: the area names in "Areas We Cover in Dubai" link to each area page
  (`/areas/<area>`) instead of to the AC maintenance page for that area.

**Validation (local production build, `next start`):**

| Check | Result |
| --- | --- |
| Status | 200 for all 13 EN + AR pages |
| Title | Unique, 41–60 characters incl. " \| Top Tier", names the area, not "Dubai" |
| Meta description | Unique, 141–160 characters |
| H1 | "{service} in {area}", one per page |
| Canonical | Self-referencing; `hreflang` en-AE / ar-AE / x-default |
| Indexing | No `noindex`; all 13 in `sitemap.xml` |
| Schema | Service, BreadcrumbList, FAQPage, LocalBusiness; all JSON parses |
| Internal links | Linked from the area page ("Our Services in {area}") and the main service page's coverage chips; link back to the main service page |
| Arabic | 100% string coverage (`npm run i18n:check`) |
| Old URLs | `/services/pest-control/deira` → 301 → `/areas/pest-control-services-deira` |

## 7. Roadmap

1. **Now:** deploy, resubmit the sitemap, request indexing for the 13 URLs.
2. **+4 weeks:** check Search Console for the 13 URLs. Pages with impressions but
   position > 20 need a stronger guide.
3. **Priority 2 batch** once the owner confirms each service is sold in that area.
4. **Villa maintenance ranking:** stop changing the villa page URL; keep area pages
   titled by area so they don't compete for "villa maintenance dubai".
5. **Needs owner input** (cannot be written without real information): project photos
   per area, Google Business Profile coordinates and price range, and any licences or
   approvals you want mentioned.

## 8. Batch 2 (built 20 Nov 2026)

**New URLs (9, English + Arabic):**

| URL | Evidence |
| --- | --- |
| /areas/electrical-services-dubai-marina | "electrician dubai marina" 10/mo; 3 GSC impressions |
| /areas/electrical-services-international-city | "electrician international city" 10/mo |
| /areas/villa-maintenance-services-al-barsha | 14 GSC impressions at position 2.5 (old URL) |
| /areas/villa-maintenance-services-jumeirah-park | 15 GSC impressions, landing on the *Jumeirah* villa page (wrong area); first service + area page for an added area |
| /areas/leak-detection-services-the-springs-and-the-meadows | 22 GSC impressions, landing on other areas' leak pages |
| /areas/carpentry-services-international-city | 15 GSC impressions at position 8.3 (old URL) |
| /areas/deep-cleaning-services-mirdif | 30 GSC impressions ("floor cleaning company in mirdif"), landing on the old AC cleaning page |
| /areas/renovation-fit-out-services-al-barari | 29 GSC impressions ("villa renovation in al barari"), old URL |
| /areas/painting-services-motor-city | 7 GSC impressions at position 2.1 (old URL) |

Old `/services/<service>/<area>` URLs for these pairs now 301 to the new pages.

**Painting review:**

- Ubersuggest UAE: "painting services dubai marina" 10/mo; Arabian Ranches, DAMAC Hills,
  Emirates Hills, Mirdif, JLT, Dubai Hills, Business Bay, JVC: 0. No other painting pages
  are justified yet.
- **Updated /areas/painting-services-dubai-hills-estate:** 54 GSC impressions for
  "painting services dubai hills", but Google showed retired Emirates Hills (27) and
  DAMAC Hills (18) painting URLs for most of them, and this page only 9. The quick answer
  now names the sub-communities (Sidra, Maple, Club Villas, the Vistas, Park Heights,
  Collective), plus a paragraph on apartments vs villas and a feature-wall FAQ.
- **Updated /areas/painting-services-dubai-marina** (position 67.8): extra FAQ on painting
  while living in the apartment.
- Al Barsha, Jumeirah and the Palm Jumeirah hub: no change needed.

**Validation:** all 9 new and 2 updated pages return 200 in English and Arabic, with unique
titles (42–60 characters), self canonicals, no noindex, sitemap entries, valid schema
and the Home → Areas → {area} → {service} breadcrumb. Arabic coverage is 100%.

**Wording note:** the Al Barari renovation guide says we provide a written scope for a
community application, not drawings. If you do supply drawings, tell us and we'll update it.
