# Content optimisation: copy edit of the whole site (21 Nov 2026)

Scope: all English copy (16,085 strings, about 228,000 words) and its Arabic, across
service pages, sub-service pages, process steps, area guides, area pages and hubs,
and the blog.

## Method

- **Grammar and punctuation:** LanguageTool (British English, matching the site's spelling) on every string.
- **Passive voice and long sentences:** a pattern check on every sentence of 6 words or more.
- **Rewrites:** passive and over-long sentences rewritten by hand in plain, active British English; simple patterns ("X are checked") converted by rule, then every result reviewed.
- **What was kept:** links, placeholders and facts. Regulatory wording (Dubai tenancy law Articles 16, 19 and 21, DEWA, Dubai Municipality, US EPA) is kept exact.
- **Arabic:** `scripts/copy-edit.ts` moves each Arabic translation to the new English text's key, so coverage stays at 100%.
- **Arabic checks:** LanguageTool (Arabic) and a punctuation scan.

## Results

| Measure | Before | After |
| --- | --- | --- |
| Sentences in passive voice | 2,179 (14.3%) | 469 (3.1%) |
| Sentences over 30 words | 411 (2.7%) | 334 (2.2%) |
| Average sentence length | n/a | 13.8 words |
| Genuine grammar/punctuation errors | ~60 | 0 known (remaining LanguageTool flags are false positives such as "Umm Suqeim", "Palm trunk", "room by room") |
| Arabic punctuation (، ؟ ؛, spacing) | correct | correct |
| Arabic repeated-word errors | 4 real | fixed |

About 1,700 strings were rewritten.

**Validation:** 724 sitemap URLs return 200, all 728 internal links resolve, all JSON-LD
parses, and Arabic coverage is 16,085/16,085.

**Left as they are:**
- The 3% remaining passives are descriptive phrases that read naturally ("handed over in the early 2000s", "is made up of").
- Short list fragments.
- FAQ questions that mirror how people search.
- The customer testimonial, which keeps the customer's own words and typos.

## Competitors ("painting services in dubai", UAE)

- **Top of the results:** a Google Maps local pack (three businesses), then an AI overview.
- **Organic results:** ServiceMarket (DA 33), fixitdesign.ae (25), an Instagram profile, lushloom.ae (26), propainters.ae (18) and urbanmop.com (33).
- **What this means:** the biggest lever is the Google Business Profile (painting category, photos, reviews), because the local pack sits above every organic result.
- **Not done:** competitor pages could not be fetched from this environment (blocked network), so no word-count or section comparison was made.
