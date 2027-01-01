# Blog content plan — Top Tier Technical Services

Written 22 October 2026. Goal: publish **6 articles a week** on /blog. Each one targets a search phrase people in Dubai actually use. Each is written to rank in Google (SEO), to be quoted as the answer in featured snippets and voice search (AEO), and to be cited by AI assistants like ChatGPT, Gemini and Perplexity (GEO).

Keyword volumes and difficulty (SD) are Ubersuggest figures for the UAE, from October 2026. Volume is monthly searches; SD runs from 0 (easy) to 100 (hard). "—" means Ubersuggest has too little data, but the topic matches real customer questions.

## Publishing rhythm

- **Monday to Saturday:** one article a day, published at 9:00 Dubai time. Sunday is for checking results.
- **Scheduling:** set each article's `published` date to its day. The site only shows an article once that date arrives (Dubai time), and blog pages refresh hourly. So a whole week can be merged in advance and the articles appear one per day.
- **Each week:** one branch and one pull request containing all six articles (`content/blog-week-N`). After merging, request indexing for the six URLs in Search Console. The daily limit is about 10 requests, so six a day fits.
- **Who writes:** Claude drafts the articles in `src/lib/blog-data.ts`, and the owner reviews the facts before merging. Ubersuggest Content Studio costs 100 credits per article, and the plan has 250 a month (200 already used in October), so it can only cover about two articles a month. Use it for title ideas only (`article_title_suggestions` is free).

## Writing checklist (every article)

**Facts — non-negotiable**
- [ ] Every statistic, regulation or rule links to its source in `sources`, with official or academic sources preferred. If a fact can't be verified, it doesn't go in.
- [ ] No prices, guarantees, certifications, approvals or response times unless the owner has confirmed them.
- [ ] No links to competitors' websites.
- [ ] Brands and services match what Top Tier actually does. Water heaters are all brands including Ariston; there is no solar or heat-pump work.

**Author**
- [ ] Set `author` on the article (`src/lib/blog-authors.ts`): `"nadem"` (Nadem, Painter) for painting topics, `"maghaz"` (Maghaz, Handyman) for everything else. The byline, the "About the author" box and the BlogPosting schema use it.
- [ ] Write as the named tradesman explaining the job, but only describe experience the owner has confirmed. No invented jobs, customers or anecdotes.

**SEO**
- [ ] The target keyword appears in the title, the first 100 words, one H2 and the meta description.
- [ ] Title is 60 characters or fewer with " | Top Tier" (use `metaTitle` if the headline is longer). Meta description is 120–155 characters.
- [ ] The slug is short and uses the keyword.
- [ ] 2–4 internal links to the matching service pages, plus one to `/contact`. Add a link back from the service page's Local Guide text to the article.
- [ ] Length is 1,000–1,600 words. Reading time is set accordingly (about 220 words a minute).
- [ ] Image has a descriptive alt text. Self-hosted images go in `public/images/blog/` with a keyword file name.

**AEO (answer engines, featured snippets, voice)**
- [ ] `quickAnswer`: a 40–60 word direct answer to the headline question that makes sense on its own.
- [ ] H2s are written as the questions people ask ("How often should…", "Why does…").
- [ ] Each section opens with a one-sentence answer, then the detail.
- [ ] Steps use numbered lists and options use bullet lists, so Google can lift them as snippets.
- [ ] 4–6 FAQs (emitted as FAQPage schema) that don't simply repeat the body.

**GEO (AI assistants citing us)**
- [ ] `keyTakeaways`: 3–5 short, factual, quotable statements.
- [ ] Name the place and the entity: "in Dubai", "Dubai Municipality", "Top Tier Technical Services".
- [ ] Use concrete numbers with their source rather than vague claims ("18 of 40 tanks", not "many tanks").
- [ ] The article appears in `/llms.txt` automatically once it's added to `blog-data.ts`.

**After publishing**
- [ ] `npm run build` passes and the SEO audit is clean.
- [ ] Request indexing in Search Console.
- [ ] After 4 weeks, check the article's impressions and position in Search Console. Refresh articles that sit at positions 8–20.

## Published

| Date | Article | Keyword | Vol | SD | Links to |
|---|---|---|---|---|---|
| 22 Oct | [Signs Your Water Tank Needs Cleaning and What to Do Next](/blog/signs-your-water-tank-needs-cleaning) | water tank cleaning | 880 | 9 | water-tank-cleaning, plumbing, waterproofing |

## Week 1 — 26 to 31 October: leaks, cooling and move-outs (written; PR open)

| Day | Working title | Target keyword | Vol | SD | Links to |
|---|---|---|---|---|---|
| Mon | Why Is My AC Not Cooling? 9 Causes and Fixes | ac not cooling / why ac not cooling | 210 / 70 | 25 / 12 | ac-maintenance-repair, contact |
| Tue | Water Leaking From Your Split AC Indoor Unit: Causes and What to Do | water leakage from a c | 390 | 18 | ac-maintenance-repair |
| Wed | Water Leaking From the Ceiling in a Dubai Apartment: What to Do First | ceiling water leakage | 210 | 15 | plumbing, waterproofing, apartment-maintenance |
| Thu | Move-Out Painting in Dubai: What Tenants and Landlords Need to Know | move out painting dubai | 260 | 12 | painting |
| Fri | Water Heater Leaking From the Bottom: Repair or Replace? | water heater leak / water leak from water heater | 90 / 90 | 25 / 19 | water-heater |
| Sat | Split AC Not Cooling but the Fan Is Running: What It Means | split ac not cooling but fan is running | 30 | 10 | ac-maintenance-repair |

## Week 2 — 2 to 7 November: before the rainy season (written)

| Day | Working title | Target keyword | Vol | SD | Links to |
|---|---|---|---|---|---|
| Mon | Roof Waterproofing in Dubai: Get It Done Before the Winter Rains | roof waterproofing dubai | 140 | 16 | waterproofing, villa-maintenance |
| Tue | Swimming Pool Maintenance Checklist for Dubai Villas | pool maintenance dubai | 590 | 19 | swimming-pool-maintenance |
| Wed | How Often Should AC Ducts Be Cleaned in Dubai? | ac duct cleaning | 2,400 | 23 | ac-duct-cleaning |
| Thu | 50 or 80 Litre Water Heater: Which Size Does Your Home Need? | 50 litre water heater / water heater 80 liter | 880 / 320 | 18 / 12 | water-heater |
| Fri | Villa Maintenance Checklist for Dubai: Monthly, Seasonal and Yearly | villa maintenance dubai | 170 | 12 | villa-maintenance, maintenance-contracts |
| Sat | Hard Water in Dubai: How It Damages Taps, Showers and Water Heaters | — | — | — | plumbing, water-heater |

## Week 3 — 9 to 14 November: everyday repairs (written)

| Day | Working title | Target keyword | Vol | SD | Links to |
|---|---|---|---|---|---|
| Mon | How to Choose a Reliable Handyman in Dubai | handyman dubai | 1,600 | 25 | carpentry, electrical, plumbing |
| Tue | Why Doors Stick and Swell in Dubai, and How a Carpenter Fixes Them | carpenter dubai | 2,900 | 12 | carpentry |
| Wed | Why Does My Breaker Keep Tripping? Common Causes in Dubai Homes | electrician dubai | 1,300 | 29 | electrical |
| Thu | Bathroom Waterproofing: Signs It Has Failed and What Repair Involves | bathroom waterproofing dubai | — | 12 | waterproofing, tiling |
| Fri | Hidden Water Leaks: How Plumbers Find Them Without Breaking Walls | water leakage detection | 590 | 44 | plumbing |
| Sat | Water Heater Repair in Dubai: The 6 Most Common Faults | water heater repair dubai | 210 | 7 | water-heater |

## Week 4 — 16 to 21 November: owners and landlords (written)

| Day | Working title | Target keyword | Vol | SD | Links to |
|---|---|---|---|---|---|
| Mon | Annual Maintenance Contracts in Dubai: What Should Be Included? | annual maintenance contract | — | — | maintenance-contracts, villa-maintenance |
| Tue | Apartment Handover Checklist: What to Check Before You Move In | apartment maintenance dubai | — | 13 | apartment-maintenance |
| Wed | Cracks in Gypsum False Ceilings: Causes and When to Worry | false ceiling dubai | — | — | gypsum-false-ceiling |
| Thu | Regrouting vs Retiling: Fixing Old Bathroom and Kitchen Tiles | tiling contractors dubai | — | — | tiling |
| Fri | How Long Does Interior Paint Last in Dubai? | painting services dubai | 3,600 | 26 | painting |
| Sat | Pre-Summer AC Service Checklist for Dubai Homes | ac service dubai | 2,400 | 12 | ac-maintenance-repair |

## What the data said (28 October 2026)

How weeks 5–8 were chosen. Sources: Search Console (28 days to 28 October), Ubersuggest `keyword_suggestions` for the UAE (location 2784), and the services already on the site.

**Search Console, 28 days:** 41 clicks, 3,211 impressions, average position 40. Impressions climbed from about 40 a day in early October to 500–650 a day on 26–27 October, as the sub-pages and the first articles were indexed.

- **Best query:** "apartment maintenance" (7 clicks at position 4.9). "villa maintenance dubai" has the most impressions (210, position 41).
- **AC duct and vent cleaning** queries ("ac vent cleaning dubai" 25 impressions, "ac vent cleaning" 24, "best ac duct cleaning dubai" 23, plus about 20 more variants at 1–12 each) sit at positions 55–90. The week 2 duct article and a new vent article (week 6) are the support for them.
- **"annual maintenance contract"** shows up at position 45 with 15 impressions. The week 4 article targets it.
- **AC repair by area** (Emirates Hills, Marina, Business Bay, Al Barsha, JBR, Palm Jumeirah) is the largest group by volume of queries. The area pages already exist. The aim is more internal links to them from the blog, not more articles.

**Ubersuggest (UAE monthly searches / search difficulty):** the service areas the blog has not covered yet are the biggest gaps.

| Topic | Volume | SD |
|---|---|---|
| pest control dubai / pest control dubai municipality | 8,100 / 8,100 | 32 / 14 |
| deep cleaning dubai | 2,900 | 26 |
| washing machine repair dubai | 2,900 | 27 |
| locksmith dubai | 2,400 | 16 |
| sofa cleaning dubai | 1,900 | 25 |
| cctv installation dubai | 880 | 21 |
| curtain installation dubai | 320 | 25 |
| ac vent cleaning | 260 | 30 |

Weeks 5–8 therefore cover **pest control, cleaning, appliances and security, and winter and holiday preparation**. AC servicing and duct cleaning are done for now and return in March. Several suggestions have no measurable volume (rats, ants, holiday homes, rain checklists). They are kept because they are real customer questions and the services exist, and are marked "—".

## Week 5 — pest control (on hold, 28 October)

**On hold.** Dubai Municipality's approved pest control list (July 2026) has no entry for Top Tier, and its notes say every pest control company working in Dubai must hold a Municipality NOC. Do not publish these until the owner confirms Top Tier's approval or an approved partner company. The research is done: EPA integrated pest management and bed bug guidance, CDC rodent seal-up guidance (openings of a quarter inch), UC IPM ant guidance, and the Municipality's own guidance notes on its list. If it is confirmed, these take 30 November to 5 December (see below). If not, drop them and review the pest control service page.

Highest-demand service not yet covered. **Before writing:** check Dubai Municipality's current pest control rules at dm.gov.ae. Do not claim Top Tier is municipality-approved until the owner confirms it.

| Day | Working title | Target keyword | Vol | SD | Links to |
|---|---|---|---|---|---|
| Mon | Pest Control in Dubai: What Dubai Municipality Expects and How to Check a Company | pest control dubai municipality | 8,100 | 14 | pest-control |
| Tue | Cockroaches in Dubai Homes: Why They Come and How to Get Rid of Them | pest control dubai cockroaches / cockroach pest control dubai | 210 / 170 | 22 / 28 | pest-control |
| Wed | Bed Bugs in a Dubai Apartment: Signs, Treatment and Preventing a Return | bed bugs pest control dubai | 210 | 15 | pest-control, sofa-carpet-cleaning |
| Thu | Ants in the Kitchen: Why They Keep Coming Back | ant pest control dubai | 90 | 15 | pest-control |
| Fri | Rats and Mice in Villas and Apartments: Signs and What to Do | — | — | — | pest-control, villa-maintenance |
| Sat | How Often Should You Have Pest Control in a Dubai Home? | pest control dubai | 8,100 | 32 | pest-control, maintenance-contracts |

## Cleaning (written; moved forward into the 23 to 28 November slots)

The cleaning articles took the 23–28 November slots when the pest control week was put on hold. The dates in the table below are the original plan; the published dates are 23 November (deep cleaning), 24 (villa checklist), 25 (move-in and move-out), 26 (sofa cleaning), 27 (kitchen) and 28 (AC vents vs ducts). **30 November to 5 December is free**: use it for the pest control week if approved, or bring week 7 forward.

| Day | Working title | Target keyword | Vol | SD | Links to |
|---|---|---|---|---|---|
| Mon | Deep Cleaning in Dubai: What It Includes and When You Need It | deep cleaning dubai | 2,900 | 26 | deep-cleaning |
| Tue | Villa Deep Cleaning Checklist, Room by Room | villa deep cleaning dubai | 170 | 11 | deep-cleaning, villa-maintenance |
| Wed | Move-In and Move-Out Cleaning for Dubai Tenants | move in deep cleaning dubai | 40 | 16 | deep-cleaning, move-in-move-out-maintenance |
| Thu | Sofa Cleaning in Dubai: Methods, Fabrics and How Often | sofa cleaning dubai | 1,900 | 25 | sofa-carpet-cleaning |
| Fri | Kitchen Deep Cleaning: Extractors, Ovens and Cabinets | kitchen deep cleaning dubai | 110 | 16 | deep-cleaning |
| Sat | AC Vents vs AC Ducts: What to Clean and When | ac vent cleaning | 260 | 30 | ac-duct-cleaning, ac-cleaning |

The Saturday article must link to and differ from the week 2 duct article ("how often"), so the two don't compete. It covers grilles and diffusers versus the ductwork behind them. The move-in and move-out article should cite Article 21 of Law No. 26 of 2007, as the move-out painting article does.

## Week 7 — 7 to 12 December: appliances and security

**Before writing:** the CCTV article needs the current Dubai rules on CCTV installation and licensing (the Security Industry Regulatory Agency, SIRA). Do not write it until the owner confirms Top Tier's own licensing for CCTV work.

| Day | Working title | Target keyword | Vol | SD | Links to |
|---|---|---|---|---|---|
| Mon | Washing Machine Not Draining? Common Causes and Fixes | washing machine repair dubai | 2,900 | 27 | appliance-repair |
| Tue | Washing Machine Repair or Replace? How to Decide | lg washing machine repair dubai / samsung washing machine repair dubai | 260 / 110 | 13 / 9 | appliance-repair |
| Wed | Locked Out of Your Dubai Home: What to Do and Who to Call | locksmith dubai / emergency locksmith dubai | 2,400 / 140 | 16 / 24 | locksmith |
| Thu | Smart Locks for Dubai Homes: Pros, Cons and Installation | smart locksmith dubai | 480 | 19 | locksmith |
| Fri | Home CCTV in Dubai: What to Know Before You Install | cctv installation dubai | 880 | 21 | cctv-installation |
| Sat | Curtains and Blinds: How to Measure, Choose and Install | curtain installation dubai | 320 | 25 | curtains-blinds |

## Week 8 — 21 to 26 December: winter and year-end (written; moved from 14–19 December, which were missed)

Seasonal. The first two are likely to be searched in the weeks before the holidays.

| Day | Working title | Target keyword | Vol | SD | Links to |
|---|---|---|---|---|---|
| Mon | Heavy Rain in Dubai: A Home Checklist for Before and After the Storm | — | — | — | waterproofing, villa-maintenance, emergency-maintenance |
| Tue | Leaving Your Dubai Home Empty Over the Holidays: A Pre-Travel Checklist | — | — | — | villa-maintenance, holiday-home-maintenance |
| Wed | Damp, Condensation and Mould in Dubai Apartments | mold in apartment dubai | 10 | 27 | waterproofing, ac-maintenance-repair |
| Thu | Holiday Home Turnaround: A Between-Guest Maintenance Checklist | — | — | — | holiday-home-maintenance |
| Fri | Year-End Maintenance Checklist for Landlords | — | — | — | apartment-maintenance, maintenance-contracts |
| Sat | Refreshing a Kitchen or Bathroom Without a Full Renovation | — | — | — | renovation-fit-out, tiling, painting |

**Sources already identified:** the National Center of Meteorology statement on the April 2024 rainfall (used in week 2) and the EPA mould guidance (used in week 4) for the rain and damp articles. DEWA publishes pre-travel advice for households, which should be fetched and read before the Tuesday article is written.

## Week 9 — 28 December to 2 January: repairs, roofs and finishes (written)

Planned on 25 December from Search Console (28 days to 22 December). Week 7's washing machine and curtain topics were never written, so they are used here. Its locksmith and CCTV topics still wait for the owner (see below). Every topic has a service page already, so each article takes the how-to question and links to that page instead of competing with it.

| Day | Article | Search demand (Search Console, 28 days) | Author | Links to |
|---|---|---|---|---|
| Mon 28 Dec | Washing Machine Not Draining? Causes and What to Check First | plan keyword "washing machine repair dubai"; "appliance repair dubai" 25 impressions | maghaz | washing-machine-repair, drain-cleaning |
| Tue 29 Dec | Wall Cracks Before Painting: Filler, Flexible Sealant or Repair? | "crack bridging heavy texture uae" 73, "graded filler for walls dubai" 36, "crack bridging wall paint dubai" 31, "wall repair" 47 | nadem | wall-repair-crack-filling, crack-repair-and-sealing |
| Wed 30 Dec | Does Your Roof Need Waterproofing? Signs to Check Before the Rain | "house roof waterproofing" 76, "roof waterproofing" 36, "roof waterproofing dubai" 24 | maghaz | roof-waterproofing, roof-and-balcony-leaks |
| Thu 31 Dec | Curtains or Blinds? How to Choose and Measure for a Dubai Home | plan keyword "curtain installation dubai" | maghaz | curtains-blinds and its sub-services |
| Fri 1 Jan | Painting Old Furniture: Preparation, Paint and Mistakes to Avoid | "furniture painting dubai" 46 at position 18.7 | nadem | furniture-painting, spray-painting |
| Sat 2 Jan | Washing Machine Repair or Replace? How to Decide | plan keyword "lg / samsung washing machine repair dubai" | maghaz | washing-machine-repair, appliance-repair |

**Sources:** only pages that were fetched and read are cited (two EPA pages on VOCs and lead, Dubai Municipality's rainy-season notice and the EPA mould guide). energy.gov, cpsc.gov, energystar.gov and gulfnews.com could not be reached from the writing session, so their figures (window-covering heat gain, cord injuries, washer efficiency) were left out. The Dubai Legislation Portal did not load either, so the curtains article tells tenants to ask the landlord without citing Law No. 26 of 2007.

## Weeks 10 to 13 — planned 1 January 2027

Planned from Search Console (28 days to 29 December). For each query, Search Console was checked for the page that already ranks, so no article competes with a service page for the same search. Each article takes the question behind the search and links to the service page.
- Dropped: floor tile replacement ("كيف تستبدل بلاط الارضية التالف", 64 impressions). The Arabic tile-replacement service page already ranks 5.5 for it with that exact title.
- Dropped: end-of-tenancy painting ("end of tenancy painting dubai" 189, "move out painting dubai" 244). The move-out painting article and service page cover it.

**Sources:** dm.gov.ae, dmpmedia.dm.gov.ae and dewa.gov.ae all refused automated requests (HTTP 403) on 1 January, so their figures are not used. That covers Dubai Municipality's six-monthly tank cleaning advice, DEWA's 24°C setting and DEWA's wiring tips. who.int and epa.gov load.

### Week 10 — 4 to 9 January (written)

| Day | Article | Search demand (Search Console, 28 days) | Author | Links to |
|---|---|---|---|---|
| Mon 4 Jan | Underground Water Tank Cleaning After Heavy Rain: What to Check | "underground water tank cleaning" 119, "underground water tank cleaning services near me" 52, "villa water tank cleaning" 85 | maghaz | ground-underground-tank-cleaning, water-tank-cleaning |
| Tue 5 Jan | AC Thermostat Not Working? What to Check Before Replacing It | "ac thermostat replacement dubai" 108 at 10 | maghaz | thermostat-installation, ac-maintenance-repair |
| Wed 6 Jan | Why Does Epoxy Flooring Peel? Causes and How to Prevent It | "best epoxy garage floor service" 381 at 9.6, "epoxy floor repairing" 17 | nadem | epoxy-flooring |
| Thu 7 Jan | Is Your Pool Losing Water? Evaporation or a Leak | "swimming pool repair" plus area variants, about 1,300 in all | maghaz | swimming-pool-maintenance, pump-filter-maintenance |
| Fri 8 Jan | Does Your Home Need Rewiring? Warning Signs to Look For | "best home rewiring service" 588, "enterprise home rewiring" 347 | maghaz | home-rewiring, electrical |
| Sat 9 Jan | Gypsum Partition or Block Wall? Choosing for a Dubai Home or Office | "gypsum partition dubai" 57, "gypsum partition in dubai" 34 | maghaz | gypsum-partitions, gypsum-false-ceiling |

### Weeks 11 to 13 — candidates (not written yet)

Check each one against Search Console again, and against the service page that ranks, before writing.

| Week | Topic | Search demand (Search Console, 28 days) | Author | Links to |
|---|---|---|---|---|
| 11 (11–16 Jan) | Central AC: repair or replace? | "hire central ac replacement" 121 at 7.2 | maghaz | ac-installation, ac-maintenance-repair |
| 11 | Instant (tankless) or tank water heater for an apartment? | "best tankless water heater service" 73 at 5.1 | maghaz | water-heater |
| 11 | Kitchen cabinet doors and hinges: repair or replace? | "custom carpentry repair dubai" 69, "joinery repair" 52 | maghaz | carpentry |
| 11 | Cracked window or glass door: what to do first | "glass repair" variants, about 180 in all | maghaz | aluminium-glass |
| 11 | Exterior villa painting: when and how often in Dubai | "hire exterior house painting" 108, "exterior wall painting dubai" 32 | nadem | exterior-painting, villa-painting |
| 11 | Terrace waterproofing: check against the two roof articles first | "terrace waterproofing dubai" 45, "terrace waterproofing services" 30 | maghaz | waterproofing |
| 12 (18–23 Jan) | Planned preventive maintenance (PPM) for commercial buildings | "commercial ppm maintenance dubai" 99, "commercial property maintenance services" 214 | maghaz | commercial-maintenance, maintenance-contracts |
| 12 | Painting a warehouse floor and walls | "warehouse painting services in dubai" 121 at 5.5 | nadem | industrial-painting, epoxy-flooring |
| 12 | Furniture assembly: what to check before booking | "furniture assembly and setup services in dubai" 43, "furniture assembly service dubai" 36 | maghaz | furniture-assembly |
| 12 | Pool pump noisy or not priming? | pool repair variants | maghaz | pump-filter-maintenance |
| 12 | Painting a shop or retail unit | "retail shop painting services in dubai" 80 at 12.6 | nadem | commercial-painting |
| 12 | Door frames that crack or swell: check against the door articles first | "door frame repair dubai" 50 | maghaz | carpentry |
| 13 (25–30 Jan) | Getting the home ready for Ramadan guests (Ramadan 2027 is expected to begin around 8 February) | seasonal | maghaz | handyman, deep-cleaning |
| 13 | Apartment maintenance for landlords between tenants: check against the landlord articles first | "landlord property maintenance dubai" 142 | maghaz | apartment-maintenance |
| 13 | AC filter cleaning: how often in Dubai (brought forward from March) | "ac filter cleaning dubai" 105 at 22.5 | maghaz | ac-cleaning |
| 13 | High-rise apartment maintenance: what the building manages and what you do | "residential tower maintenance dubai" 153, "high-rise maintenance dubai" 68 | maghaz | apartment-maintenance |
| 13 | Commercial exterior painting: access, timing and finishes | "commercial exterior painting services" 62 at 10.6 | nadem | commercial-painting, exterior-painting |
| 13 | Villa boundary wall painting and repair | painting area queries | nadem | exterior-painting |

## Month 2 housekeeping

- **From 23 November:** check each week 1 article in Search Console (impressions, position). Anything at positions 8–20 after four weeks is a refresh candidate.
- **Internal links:** link the new articles to the area pages for AC repair where relevant, since those pages already collect the most impressions.
- **Planning rounds:** week 9 was planned on 25 December, and weeks 10 to 13 on 1 January (see above). The next round is due around 29 January. Expect AC servicing and duct cleaning topics to return from late February.

## Topics that need the owner's input first

- **Tenant vs landlord: who pays for repairs in Dubai.** This is high-interest, but it involves tenancy law (RERA / Law No. 26 of 2007). Only write it with the law cited directly and a clear "not legal advice" note.
- **Water tank cleaning costs in Dubai.** This needs Top Tier's real price ranges.
- **Pest control (week 5).** Which pest control products and methods Top Tier uses, whether it holds any Dubai Municipality approval, and whether treatments are safe for children and pets. Don't claim any of these without confirmation.
- **CCTV (week 7).** Whether Top Tier holds the licence required for CCTV installation in Dubai. If not, the article should be dropped or reframed.
- **Locksmith (week 7).** Whether an emergency or 24-hour service really exists, and its service area. Don't promise response times.
- **Cleaning prices and appliance repair costs (weeks 5–7).** Real price ranges, if the owner wants them in the articles.
- **Case studies** ("How we fixed a ceiling leak in a JVC apartment"). These are the strongest E-E-A-T content, but they need real jobs and real photos.

## Keeping the plan fresh

Every four weeks, plan the next four weeks of topics:
1. Search Console → Performance → Queries (last 28 days). Look for queries with impressions but no page that answers them directly.
2. Ubersuggest `keyword_suggestions` for each service, with location UAE (2784). Prefer SD under 30 and clear question intent.
3. Account for the seasons. Waterproofing and painting fit November–February (cooler weather, winter rains). AC servicing and duct cleaning fit March–May, before summer. Pools and water tanks fit spring and summer.
