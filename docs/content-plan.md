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

## Topics that need the owner's input first

- **Tenant vs landlord: who pays for repairs in Dubai.** This is high-interest, but it involves tenancy law (RERA / Law No. 26 of 2007). Only write it with the law cited directly and a clear "not legal advice" note.
- **Water tank cleaning costs in Dubai.** This needs Top Tier's real price ranges.
- **Case studies** ("How we fixed a ceiling leak in a JVC apartment"). These are the strongest E-E-A-T content, but they need real jobs and real photos.

## Keeping the plan fresh

Every four weeks, plan the next four weeks of topics:
1. Search Console → Performance → Queries (last 28 days). Look for queries with impressions but no page that answers them directly.
2. Ubersuggest `keyword_suggestions` for each service, with location UAE (2784). Prefer SD under 30 and clear question intent.
3. Account for the seasons. Waterproofing and painting fit November–February (cooler weather, winter rains). AC servicing and duct cleaning fit March–May, before summer. Pools and water tanks fit spring and summer.
