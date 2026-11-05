# Demand Gen campaign: Painting services, Dubai

**Account:** Top Tier Technical Services (231-871-2095)
**Goal:** Leads (WhatsApp clicks, calls, quote-form submissions) from people in Dubai looking for painters.
**Ad copy:** [`ads.csv`](./ads.csv) has 7 ads, one per landing page. Every line is within Google's limits: headlines are 40 characters or fewer, descriptions 90 or fewer, and the business name 25 or fewer.

All claims in the ads come from the live service pages: free quote, same-day quotes for straightforward jobs, WhatsApp photo quotes, prep work and protection, and timing to the handover date. The ads make no price, warranty or "best/No.1" claims, because the site doesn't make them.

---

## 1. Campaign settings

| Setting | Value |
|---|---|
| Campaign name | `DG \| Painting \| Dubai \| EN` |
| Type | Demand Gen |
| Objective | Leads |
| Conversion goals | Use only primary lead actions: WhatsApp click, phone click, quote form submit. Turn off page views and other micro-conversions for this campaign. |
| Bidding | **Maximize conversions** with no target CPA for the first 2–3 weeks. Add a target CPA after about 30 conversions. If the account has no working lead conversion yet, start on **Maximize clicks** and switch once tracking records leads. |
| Budget | **AED 200/day** suggested starting point. Google recommends a Demand Gen daily budget of at least 15× your target CPA, so raise it if your cost per lead is higher. |
| Channels | YouTube, Discover, Gmail **on**. Google Display Network **off** at launch, because it brings cheap, low-intent traffic. Test it later. |
| Ad schedule | All days, all hours. Quote requests on WhatsApp and the form arrive outside office hours too. |
| Final URL suffix | Set per ad in `ads.csv` (`utm_source=google&utm_medium=demand_gen&utm_campaign=painting_dubai&utm_content=dg-0X`) |
| Brand safety | Inventory type: **Standard**. Exclude content labels: Embedded YouTube videos, Live streams, Games. Exclude mobile app categories (Games, Kids). |

### Location & language (Demand Gen sets these per ad group; apply to all 3)

- **Location:** Dubai, United Arab Emirates (city).
- **Location option:** *Presence: people in or regularly in your targeted locations.* Don't use "presence or interest", which would show ads to people abroad searching about Dubai.
- **Languages:** English and Arabic. Many Arabic-setting phones in Dubai read English ads, and the site has full Arabic pages.

---

## 2. Ad groups, audiences and ads

Demand Gen has no keywords. It reaches people through **audiences**. The strongest signal for a local service is a **custom segment built from Google search terms**: it reaches people who recently searched those phrases on Google, then shows them the ad on YouTube, Discover and Gmail.

Three ad groups keep the budget concentrated. Demand Gen learns poorly when spending is spread across many small ad groups.

### AG1 Interior Painting

Ads: **DG-01** `/services/painting` · **DG-02** `/services/wall-painting` · **DG-03** `/services/painting/ceiling-touch-up-painting` · **DG-04** `/services/apartment-painting`

Custom segment `CS – Interior painting Dubai`, set to *People who searched for any of these terms on Google*:

```
painting services dubai
painters in dubai
painter near me
painting company dubai
house painting dubai
apartment painting dubai
flat painting dubai
wall painting dubai
interior painting dubai
room painting dubai
ceiling painting dubai
paint my apartment dubai
painting contractor dubai
home painting services dubai
```

Add as well:
- In-market: *Home & Garden Services → Home Improvement Services*.
- Optimized targeting: **Off** for the first 2 weeks, then test it on.

### AG2 Villa & Exterior Painting

Ads: **DG-05** `/services/villa-painting` · **DG-06** `/services/exterior-painting`

Custom segment `CS – Villa & exterior painting Dubai`, set to *searched for*:

```
villa painting dubai
villa painters dubai
exterior painting dubai
exterior wall painting dubai
villa exterior paint dubai
boundary wall painting dubai
house exterior painting dubai
villa repaint dubai
villa renovation dubai
villa maintenance dubai
```

Add as well:
- In-market: *Home Improvement Services*.
- Optimized targeting: **Off** for the first 2 weeks.

### AG3 Move-Out Painting

Ad: **DG-07** `/services/move-out-painting`

Custom segment `CS – Move-out Dubai`, set to *searched for*:

```
move out painting dubai
moving out painting dubai
end of tenancy painting dubai
apartment handover painting dubai
painting before moving out
tenancy deposit refund dubai
move out cleaning dubai
movers dubai
packers and movers dubai
```

Add as well:
- Life events: *Moving soon* and *Recently moved*.
- Optimized targeting: **Off**. This audience is narrow on purpose.

### Exclusions (all ad groups)

- Age: exclude **18–24**. Tenants and owners booking painting work rarely fall in that range; leave it in observation if you prefer to check first.
- Exclude your existing customers once you have a Customer Match list. This can be created through the connected Windsor.ai integration.

---

## 3. Image plan (from your `Downloads/pics` folder)

Upload these to **each** ad. A Demand Gen multi-asset ad takes up to 20 images.

| Format | Ratio | Recommended size | Minimum | Required |
|---|---|---|---|---|
| Landscape | 1.91:1 | 1200 × 628 | 600 × 314 | Yes |
| Square | 1:1 | 1200 × 1200 | 300 × 300 | Yes |
| Portrait | 4:5 | 960 × 1200 | 480 × 600 | Strongly recommended (Discover and YouTube Shorts) |
| Logo | 1:1 | 1200 × 1200 | 128 × 128 | Yes |

Max 5 MB per image. Aim for **at least 3 images in each ratio per ad**.

Which pictures go with which ad:

| Ad | Best images |
|---|---|
| DG-01 Painting | Mixed: painter at work, finished bright living room, villa exterior |
| DG-02 Wall painting | Roller on a wall, feature/accent wall, clean masked edge close-up |
| DG-03 Ceiling | Painter on a ladder at a ceiling, before/after of a stained ceiling |
| DG-04 Apartment | Finished apartment living room or bedroom, furniture covered with sheets |
| DG-05 Villa | Villa interior (double-height hall, staircase), team inside a villa |
| DG-06 Exterior | Villa exterior and boundary walls, scaffolding or ladder outdoors |
| DG-07 Move-out | Empty freshly painted apartment, patching and filling wall marks |

Image rules that keep ads approved and performing:
- Use real job photos. They beat stock photos for local services.
- Little or no text on the image; Google may limit images with heavy text overlays.
- No collages, borders, blurry or upscaled photos, and keep the subject centred so automatic crops still work.
- Before/after pairs are fine, but put them in one image only when they're clearly split; otherwise upload them as two images.

---

## 4. Optional: video

Demand Gen performs better with at least one vertical (9:16) and one horizontal (16:9) video of 10–30 seconds. A simple phone clip works: rolling a wall, then a finished-room pan, then an end card with "Free quote on WhatsApp". Add the videos as a separate *Demand Gen video ad* in AG1 and AG2.

---

## 5. Launch checklist

1. **Conversions:** check that WhatsApp click, call click and form submit (fired through GTM `GTM-PXWKC2WB`) are **primary** conversion actions in Google Ads, and that each one has recorded at least one test conversion.
2. Create the campaign with the settings in section 1, leaving it **paused**.
3. Create the 3 custom segments from section 2 (*Tools → Shared library → Audience manager → Custom segments*).
4. Create AG1–AG3 with Dubai location, English and Arabic, the audiences and the age exclusion.
5. Add the 7 ads from `ads.csv` with your images, business name **Top Tier Tech Services**, square logo and CTA **Get quote**.
6. Preview the ads on Discover, YouTube and Gmail, then enable the campaign.
7. Leave it alone for **14 days**: Demand Gen needs a learning period. Then review cost per lead by ad group, pause images with low CTR, and move budget toward the best ad group.

## 6. What to review after 2 weeks

- Cost per lead and lead volume by ad group (AG1/AG2/AG3).
- Asset performance: replace any image or headline rated "Low".
- Placements and channels: if Gmail or Discover brings clicks but no leads, check the landing page on mobile first, then consider narrowing.
- Search-term ideas: carry over any phrases that work in your Search campaigns into the custom segments.
