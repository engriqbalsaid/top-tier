# Semantic SEO strategy and topical map (21 Nov 2026)

**Data:**
- UAE search volumes from Ubersuggest (location 2784), 20–21 Nov 2026.
- Google autocomplete fan-out for the UAE (Ubersuggest Google suggestions).
- Search Console queries, 20 May – 19 Nov 2026.

No volume has been estimated. "0" means below Ubersuggest's threshold.

## 1. Central entity and source context

| | |
| --- | --- |
| Central entity | Top Tier Technical Services LLC, a property maintenance company in Dubai |
| Source context | One licensed team that maintains, repairs and refurbishes villas, apartments, offices and shops |
| Central search intent | "Who can fix / maintain this in my Dubai property, how, for how much, and how soon?" |
| Primary geography | Dubai (city entity, Wikidata Q612), with 44 area pages |
| Languages | English (en-AE) and Arabic (ar-AE), every node in both |

Every page answers part of that central intent for one **service × property × place**
combination. Pages outside it (jobs, salaries, car AC, product shops) are out of scope. The
autocomplete data shows large job and salary query families for "plumber/electrician dubai"
that the site should **not** chase.

## 2. Topical map

**Core section** (money pages, where the business earns) and **outer section** (support
content that builds topical authority and links into the core).

### Pillar A. Painting (priority pillar, see `painting-seo-strategy-2026-11-20.md`)

| Node | URL | Role | Demand (UAE/mo) |
| --- | --- | --- | --- |
| Painting services | /services/painting-dubai | Pillar | 4,400 + 4,400 + 3,600 |
| Wall / interior painting | /services/interior-wall-painting-dubai | Core | 880 + 590 + 480 + 320 |
| Apartment painting | /services/apartment-painting-dubai | Core | 590 + 210 |
| Villa painting | /services/villa-painting-dubai | Core | 590 + 320 + 170 |
| Move-out painting | /services/move-out-painting-dubai | Core | 260 |
| Furniture, door, spray, exterior, office, commercial, industrial, studio, epoxy, decorative | /services/…-dubai | Core | 480 (epoxy) … 0 |
| Painting area pages (5) + Palm hub | /areas/painting-services-… | Core (local) | 210 (Marina) |
| Painting blog posts (interior paint life, move-out painting) | /blog/… | Outer | – |

### Pillar B. Air conditioning

| Node | URL | Role | Demand |
| --- | --- | --- | --- |
| AC maintenance & repair | /services/ac-maintenance-repair-dubai | Pillar | ac repair dubai 3,600; ac maintenance dubai 1,900; ac maintenance company dubai 210; emergency ac repair dubai 210 |
| AC duct cleaning | /services/ac-duct-cleaning-dubai | Core | 1,300; best… 210; price 140 |
| AC cleaning | /services/ac-cleaning-dubai | Core | 1,000; cost 70 |
| AC installation | /services/ac-installation-dubai | Core | – |
| Thermostat installation | /services/thermostat-installation-dubai | Core | – |
| AC sub-pages (gas refill, central repair, split cleaning, drain clearing…) | /services/…-dubai | Core | – |
| AC area pages (21) | /areas/ac-maintenance-services-… | Core (local) | jvc 210, marina 70… |
| AC blog (not cooling, leaking, duct cleaning frequency, pre-summer checklist) | /blog/… | Outer | – |
| Partner brand | acexpertsdubai.com | External | – |

### Pillar C. Plumbing, water and leaks

| Node | URL | Role | Demand |
| --- | --- | --- | --- |
| Plumbing | /services/plumbing-dubai | Pillar | plumber dubai 1,900; emergency plumber dubai 390; "water pump services" family 260 |
| Leak detection | /services/leak-detection-dubai | Core | water leak detection dubai 90 |
| Waterproofing | /services/waterproofing-dubai | Core | 170; roof waterproofing 140 |
| Water heater | /services/water-heater-repair-dubai | Core | – |
| Drain cleaning, water tank cleaning | /services/…-dubai | Core | – |
| Blog (ceiling leak, water heater leaking, hard water, bathroom waterproofing, roof before rains) | /blog/… | Outer | – |

### Pillar D. Electrical

| Node | URL | Role | Demand |
| --- | --- | --- | --- |
| Electrical works | /services/electrical-dubai | Pillar | electrician dubai 1,300; emergency electrician 70 |
| Sub-pages (DB repair, sockets, rewiring, panel wiring), CCTV, thermostat | /services/…-dubai | Core | – |
| Blog (breaker keeps tripping) | /blog/… | Outer | – |

### Pillar E. Property maintenance (by property type)

| Node | URL | Role | Demand |
| --- | --- | --- | --- |
| Homepage | / | Entity home | maintenance company dubai 1,600; property / home maintenance company 170 / 170 |
| Villa maintenance | /services/villa-maintenance-dubai | Pillar | 170 |
| Apartment maintenance | /services/apartment-maintenance-dubai | Core | 10 (GSC shows more) |
| Commercial maintenance | /services/commercial-maintenance-dubai | Core | building maintenance company 260 |
| Maintenance contracts | /maintenance-contracts | Core | – |
| Handyman | /services/handyman-dubai | Core | 1,600 |
| Holiday home, move-in/out, emergency | /services/…-dubai | Core | – |
| Pool maintenance | /services/swimming-pool-maintenance-dubai | Core | pool maintenance company dubai 390 |
| Villa / apartment / contract blog posts | /blog/… | Outer | – |

### Pillar F. Fit-out and finishing

Carpentry, gypsum and false ceilings, renovation and fit-out, tiling, aluminium and glass,
curtains and blinds, furniture assembly, locksmith. These are core pages, with demand mostly
below the threshold and supported by the handyman and renovation pages.

### Pillar G. Cleaning and pest

Deep cleaning, sofa and carpet cleaning, and pest control. Core pages; local pest control
pages carry most of the verified demand (International City 260, Deira 110).

### Geo layer

44 area pages (`/areas/<area>`) act as local hubs: each links to its local service pages
and to Dubai-wide pages labelled accurately. Service + area pages link up to the area hub
and across to the Dubai-wide service page.

## 3. Linking rules (semantic)

1. **Pillar to core:** every pillar links to every core node in its pillar, with the node's entity name as anchor text. Implemented for painting on 20 Nov.
2. **Core to pillar:** every sub-page's last paragraph links back ("The full service is on our [[…]] page"). Already in place.
3. **Cross-pillar:** only where the user's task crosses trades, e.g. leak detection → waterproofing → painting, or AC → electrical when the breaker trips.
4. **Outer to core:** each blog post links to the service page that solves the problem it explains.
5. **Local:** area hub ↔ local service page ↔ Dubai-wide page, with "in {area}" anchors only when the target is local.

## 4. Gaps in the map

| Gap | Evidence | Recommendation |
| --- | --- | --- |
| "maintenance company dubai" (1,600) not named on the homepage | Coverage scan | **Done:** homepage direct answer now says "a Dubai property maintenance company" |
| AC system types and brands (fan-out: daikin / lg / samsung / gree / window / central ac repair dubai) | Autocomplete | **Done:** FAQ on system types, plus brand and warranty guidance. **Owner to confirm** which brands you service, so they can be named. |
| Emergency fan-out (emergency ac repair 210, emergency plumber 390) | Volumes | **Done:** AC and electrical FAQs route to emergency maintenance, with honest hours (8 AM–8 PM, every day). No "24/7" claims. |
| Water pumps (260 family) | Volume | **Done:** plumbing FAQ on villa water pumps |
| "Does duct cleaning work?", mould, "how often" | Autocomplete questions | **Done:** two FAQs on the duct page, with the guide linked |
| DEWA approval for new circuits; DEWA bill and hidden leaks | Autocomplete + blog | **Done:** electrical and plumbing FAQs |
| Contracts: emergencies, villa contract cost | Coverage scan | **Done:** two FAQs on /maintenance-contracts |
| Pool maintenance company (390) | Volume | Next: review the pool page title for "company" phrasing |
| Building maintenance company (260) | Volume | Next: commercial maintenance page section for building managers |
| Car AC, jobs, salaries | Autocomplete | Out of scope; do not target |
