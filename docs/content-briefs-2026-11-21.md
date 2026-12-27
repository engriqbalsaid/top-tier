# Content briefs: entities, attributes, intent and query fan-out (21 Nov 2026)

There are eight briefs, one for each of the highest-demand pages. Each brief lists:
- the query cluster with verified UAE volumes;
- the search intent;
- the main entity and its attributes, and related entities;
- the **query fan-out**: the follow-up questions a searcher or an AI answer engine expands
  the head query into, taken from Google autocomplete for the UAE;
- where each fan-out item is answered on the page.

**Status key:** ✅ already covered · ➕ added in this round · ⚠️ needs owner input · ✖ out of scope.

---

## Brief 1. Painting services in Dubai

**URL:** /services/painting-dubai (pillar)

**Queries (UAE/mo):**
- painting services in dubai 4,400; paint services dubai 4,400; painting services dubai 3,600
- painter dubai 720; house painting services 390; home painting 320 / 260
- professional painting services 320; painting company in dubai 320; best painting services 170; painting contractors dubai 140

**Intent:** commercial / transactional. The searcher wants a reliable painter and a price.

**Main entity:** painting service (house painting). **Attributes:**
- property type (apartment, villa, townhouse, office, shop, warehouse)
- surface (walls, ceilings, doors, exterior, furniture, metal)
- finish (matt, silk, gloss, texture, Venetian-style plaster)
- preparation (crack filling, sanding, primer)
- coats, drying time, colour matching, furniture protection
- price (per apartment size, per villa size, per room; white vs colour paint)
- duration, building rules (towers), community rules (exterior colours)

**Related entities:** paint manufacturer ⚠️ (brands to confirm, e.g. Jotun), primer, emulsion, elastomeric / crack-bridging coating, epoxy, Dubai communities.

| Fan-out query | Answered by | Status |
| --- | --- | --- |
| painting services in dubai price / painting price in dubai / how much does a painting service cost | 4 owner-approved price tables + "What affects the price" | ✅ |
| apartment painting services dubai | Link to apartment page + comparison table | ✅ |
| villa painting services dubai | Link to villa page | ✅ |
| interior / exterior painting services dubai | Wall-painting and exterior pages, comparison table | ✅ |
| office / commercial / shop / warehouse painting | Linked in "Every Painting Service" | ✅ |
| move out painting services dubai | Linked | ✅ |
| door / furniture painting services dubai | Linked | ✅ |
| painting services dubai photos | Gallery leads with own job photos | ✅ |
| painting services dubai marina / jumeirah / business bay | Area pages (Marina, Jumeirah exist; Business Bay 0 volume) | ✅ |
| best / #1 / professional painting services | Trust: process, preparation, written quote; **real reviews and project case studies needed** | ⚠️ |
| painters salary in dubai | Jobs intent | ✖ |

**Schema:** Service, FAQPage, BreadcrumbList, WebPage + speakable (all in place).

---

## Brief 2. AC repair and maintenance in Dubai

**URL:** /services/ac-maintenance-repair-dubai (pillar)

**Queries:**
- ac repair dubai 3,600; ac maintenance dubai 1,900
- ac repair dubai near me 390; ac maintenance company dubai 210; ac maintenance dubai near me 210
- emergency ac repair dubai 210; ac maintenance dubai 24 7 140; best ac repair dubai 90

**Intent:** transactional, often urgent.

**Main entity:** air conditioner repair / HVAC service. **Attributes:**
- system type (split, ducted / central, fan coil unit on district cooling, window, VRF ⚠️)
- fault (not cooling, leaking, noisy, tripping, ice on coil, low gas)
- component (compressor, capacitor, fan motor, coil, thermostat, drain)
- refrigerant, service interval (3–4 months in Dubai), contract (AMC), price, response time, brand and warranty

**Related entities:** DEWA, district cooling (Empower / Emicool ⚠️ not named), AC brands ⚠️, Dubai summer.

| Fan-out query | Answered by | Status |
| --- | --- | --- |
| ac repair dubai price / cost / ac service cost in dubai | Price guide on page (owner-approved) | ✅ |
| ac repair dubai near me / [area] | 21 AC area pages + ServiceAreas links | ✅ |
| emergency / 24 7 / same day / urgent ac repair | FAQ "My AC stopped in the summer heat" → emergency maintenance; open 8 AM–8 PM every day (no 24/7 claim) | ➕ |
| central / duct / split / window / vrf ac repair | FAQ "Which types of AC system do you repair?" (VRF not claimed) | ➕ |
| daikin / lg / samsung / gree / o general / midea / carrier ac repair dubai | FAQ "Can you repair my AC brand?" (label photo + warranty advice) | ➕ ⚠️ name the brands you service |
| ac maintenance contract dubai | Link to maintenance contracts | ✅ |
| ac leak repair / ac not cooling | Blog posts + FAQs | ✅ |
| ac gas refill | Sub-page | ✅ |
| car ac repair dubai (320) | Different business | ✖ |
| ac repair salary | Jobs | ✖ |

---

## Brief 3. AC duct cleaning in Dubai

**URL:** /services/ac-duct-cleaning-dubai

**Queries:** ac duct cleaning dubai 1,300; best ac duct cleaning dubai 210; ac duct cleaning dubai price 140; cheapest 40.

**Intent:** commercial investigation, then transactional. Searchers doubt whether it works.

**Main entity:** air duct cleaning. **Attributes:**
- system (ducted / central)
- components (supply and return ducts, grilles, diffusers, AHU / FCU, filter, drain tray)
- method (access points, brushing, vacuum)
- reasons to clean (EPA: visible mould, vermin, heavy dust)
- frequency, price, before/after evidence, air quality

**Related entities:** U.S. EPA, mould, dust mites / allergens, construction dust.

| Fan-out query | Answered by | Status |
| --- | --- | --- |
| does ac duct cleaning work / really work | FAQ "Does AC duct cleaning actually work?" | ➕ |
| do ac ducts need to be cleaned / is it important in dubai | Same FAQ + blog guide | ➕ |
| how often should ac ducts be cleaned | Blog guide, linked | ✅ |
| ac duct cleaning process / procedure | Sub-page "duct cleaning process" | ✅ |
| price / cost / charges | Price guide | ✅ |
| mould in ducts | FAQ "Can dirty AC ducts cause mould?" | ➕ |
| before and after | Gallery; **real before/after photos needed** | ⚠️ |
| ac vent cleaning / hvac duct cleaning | Diffuser and grille sub-page | ✅ |

---

## Brief 4. AC cleaning in Dubai

**URL:** /services/ac-cleaning-dubai

**Queries:** ac cleaning dubai 1,000; ac cleaning dubai cost 70; best 40; deep ac cleaning 20.

**Intent:** transactional.

**Entity attributes:** split, ducted and central units; filter, coil, blower, drain tray; interval (3–4 months); smells and leaks; price.

**Coverage:** every scanned attribute is present ✅. Fan-out "how much is ac cleaning dubai" is answered by the price guide ✅. Keep the page distinct from duct cleaning: the comparison section "AC Cleaning, AC Servicing and Duct Cleaning" already exists ✅.

---

## Brief 5. Plumber in Dubai

**URL:** /services/plumbing-dubai (pillar)

**Queries:** plumber dubai 1,900; emergency plumber dubai 390; "aqua plumber dubai water pump services" 260; best plumber 90; near me 50; marina 30.

**Intent:** transactional, often urgent.

**Main entity:** plumbing service. **Attributes:**
- fixture (taps, mixers, toilets, showers, basins)
- pipework (supply, drain), water heater, water pump, storage tank
- pressure, leaks, blockages, response time, price

**Related entities:** DEWA (water meter / bill), water tank, hard water / limescale, building management.

| Fan-out query | Answered by | Status |
| --- | --- | --- |
| emergency plumber dubai / 24 hours / urgent | FAQ "Do you offer an emergency plumber in Dubai?" → emergency maintenance; open 8 AM–8 PM every day | ➕ |
| water pump services | FAQ "Do you repair villa water pumps?" | ➕ |
| plumber in dubai price / hourly rate | Price guide (hourly sessions) | ✅ |
| high DEWA water bill / hidden leak | FAQ "Why is my DEWA water bill suddenly high?" | ➕ |
| toilet / drain plumber | Sub-pages | ✅ |
| plumber [area] | Plumbing area pages (JVC, International City, Marina) | ✅ |
| plumber salary / jobs / flight story | Not service intent | ✖ |

---

## Brief 6. Electrician in Dubai

**URL:** /services/electrical-dubai (pillar)

**Queries:** electrician dubai 1,300; emergency electrician dubai 70; best 20; marina 10.

**Main entity:** electrical repair service. **Attributes:** breaker tripping, distribution board, sockets and switches, lighting, rewiring, earthing, load, DEWA approval, safety, price.

| Fan-out query | Answered by | Status |
| --- | --- | --- |
| emergency electrician / 24 7 | FAQ "Do you handle electrical emergencies?" | ➕ |
| DEWA approval / regulations | FAQ "Do new circuits need DEWA approval?" | ➕ |
| electrician near me / [area] | Electrical area pages (Marina, International City) | ✅ |
| electrician services / repair | Page body + sub-pages | ✅ |
| salary / jobs / visa / interview (several families of 90–480) | Jobs intent | ✖ |

---

## Brief 7. Handyman in Dubai

**URL:** /services/handyman-dubai

**Queries:** handyman dubai 1,600; german handyman 30; professional 10.

**Intent:** transactional; small jobs grouped into one visit.

**Entity attributes:**
- jobs: doors, handles, shelves, TV mounting, furniture assembly, curtains, taps, sockets, sealing, touch-ups
- price per hour, licence, limits (DEWA, gas, structural)

| Fan-out query | Answered by | Status |
| --- | --- | --- |
| handyman dubai price / cost / per hour | Price guide (hourly) | ✅ |
| handyman services list | Page body | ✅ |
| curtains / tv mounting | FAQ "Can a handyman hang curtains, blinds and TVs?" | ➕ |
| how to choose / licensed handyman | Blog "how to choose a handyman" | ✅ |
| same day / 24/7 | Not claimed (no verified same-day capacity) | ⚠️ confirm before adding |
| handyman [area] | 6 handyman area pages | ✅ |
| app / jobs | Out of scope | ✖ |

---

## Brief 8. Maintenance company in Dubai (homepage) and maintenance contracts

**URLs:** / and /maintenance-contracts

**Queries:**
- maintenance company dubai 1,600; pool maintenance company 390 (pool page); building maintenance company 260
- home maintenance company 170; property maintenance company 170; best maintenance company 110

**Intent:** commercial investigation. The searcher is comparing companies.

**Main entity:** Top Tier Technical Services LLC (Organization / HomeAndConstructionBusiness). **Attributes:**
- trade licence (in schema), address, opening hours (8 AM–8 PM, every day), phone, Google Business Profile
- services, property types, areas, contracts (AMC), response time, written quotes

| Fan-out query | Answered by | Status |
| --- | --- | --- |
| maintenance company dubai / property maintenance company | Homepage direct answer now names "a Dubai property maintenance company" | ➕ |
| list of / top 10 maintenance companies in dubai | Comparison listicles; not targeted (we can't rank others honestly) | ✖ |
| annual maintenance contract for villa dubai | /maintenance-contracts + villa contract price ranges | ✅ |
| villa maintenance cost dubai | Villa page price ranges + new contracts FAQ linking to them | ➕ |
| emergencies under contract | New contracts FAQ | ➕ |
| reviews / best | Testimonials (real, unedited) + Google reviews link; **more reviews needed** | ⚠️ |
| how to open a maintenance company / licence cost | Business-setup intent | ✖ |

---

## Owner input that would strengthen these briefs

1. The AC brands you service, so the AC page can name them.
2. Paint brands you use.
3. Whether you offer same-day visits, and in which hours.
4. Real before/after photos (duct cleaning, painting) and project details.
5. More Google reviews: the local pack sits above every organic result for the head terms.
