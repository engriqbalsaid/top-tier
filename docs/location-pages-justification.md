# Location pages: justification and limits

**Status: draft, not signed off.** Figures measured on 23 December 2026 (live site; Search Console
23 September to 21 December 2026).

There are 123 location pages in English and 123 in Arabic. Our SEO guideline treats more than 50 as
a hard stop unless the reason for keeping them is written down.

## What supports keeping them

- No near-duplicates. The closest pair of location pages shares 52% of its text (the report flags
  anything above 80%).
- Google shows them: 109 English `/areas/` addresses had at least one impression, 4,762 impressions
  in total.

## What does not

- 131 of the 246 pages have fewer than 300 words that appear on no other page (English 51,
  Arabic 80). That is this site's own definition of thin.
- Traffic is small: 34 clicks in 90 days in English, 19 of them from one page
  (`ac-duct-cleaning-services-al-barari`). Arabic: about 200 impressions and 6 clicks.

## Decision (to be confirmed by the owner)

- [ ] The company really does serve every area that has a page.
- [ ] Keep the existing pages, and add no new location pages until the thin ones are improved.
- [ ] Improve pages that already have impressions first, using real job photos and details from
      work done in that area. Do not pad them with generic text.
- [ ] Around late March 2027, review pages that are still thin and have had no impressions, and
      redirect them to their area or service page.

Signed off by: ____________________  Date: __________

## How to re-measure

`npm run seo:content-similarity -- --origin https://www.toptiertechservices.com`
