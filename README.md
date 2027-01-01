# Route & Rucksack

Astro + MDX content site for **https://routeandrucksack.site** — international
hiking gear guides (~65% of editorial output) paired with Pakistan trekking
guides (~35%). Tagline: “Smarter gear choices. Better trails, wherever you go.”

**Status: LAUNCHED (2026-12-20).** Live on Vercel with HTTPS; the apex domain
is primary and `www` 308-redirects to it. Domain registered at Hostinger
(DNS: apex A record + `www` CNAME to Vercel; leave MX/TXT records alone).
Pushes to `main` in this repository auto-deploy on Vercel. Vercel cannot run
a standard WordPress install, which is why this is a static Astro site.

**This repository is public** — that is required to deploy on Vercel without
a premium plan. Therefore: no secrets in the repo (ever), and research notes
(`docs/research/`) and unpublished drafts stay local-only (see `.gitignore`).
Articles are pushed only when publish-ready. Note the initial commit in
history contains early gloves research/draft material that was later removed
from the tree; it was not erased from history.

## Published guides (15)

- [Best Hiking Gloves](https://routeandrucksack.site/guides/best-hiking-gloves/)
- [Best Hiking Socks](https://routeandrucksack.site/guides/best-hiking-socks/)
- [Best Hiking Backpacks](https://routeandrucksack.site/guides/best-hiking-backpacks/)
- [Best Trekking Poles](https://routeandrucksack.site/guides/best-trekking-poles/)
- [Best Hiking Boots](https://routeandrucksack.site/guides/best-hiking-boots/)
- [Best Rain Jackets for Hiking](https://routeandrucksack.site/guides/best-rain-jackets-hiking/)
- [Fairy Meadows Trek](https://routeandrucksack.site/guides/fairy-meadows-trek/)
- [Hunza Valley Hiking](https://routeandrucksack.site/guides/hunza-valley-hiking/)
- [Trekking in Pakistan Packing List](https://routeandrucksack.site/guides/pakistan-packing-list/)
- [Best Hiking Boots for Wide Feet](https://routeandrucksack.site/guides/best-hiking-boots-wide-feet/)
- [Osprey Atmos AG 65 vs Gregory Paragon 60](https://routeandrucksack.site/guides/osprey-atmos-vs-gregory-paragon/)
- [Pakistan Trekking Permits Explained](https://routeandrucksack.site/guides/pakistan-trekking-permits/)
- [Merrell Moab 3 vs Keen Targhee IV](https://routeandrucksack.site/guides/merrell-moab-vs-keen-targhee/)
- [Best Hiking Boots for Women by Foot Shape](https://routeandrucksack.site/guides/best-hiking-boots-women/)
- [Can Foreigners Trek Independently in Pakistan?](https://routeandrucksack.site/guides/independent-trekking-pakistan/)

30 pages total. `robots.txt` allows all
crawlers and declares the sitemap, RSS carries the 15 guides. Articles are bylined to founder/editor Abu Sufyan
(/author/abu-sufyan/, bio from abusufyan.xyz). No affiliate
links or printed prices are live yet.

## Local development

```bash
npm install
npm run dev      # local dev server (draft guides visible)
npm run build    # production build to dist/ (drafts excluded)
npm run preview  # preview the production build
npm run check    # Astro/TypeScript diagnostics
```

Site URL is `https://routeandrucksack.site` in `astro.config.mjs`, with
`trailingSlash: 'always'` so canonicals, sitemap and internal links agree.

## Design & article layout

- Brand: forest green / deep pine / trail green, warm sand, summit gold.
  Fraunces (display) + Public Sans (body), self-hosted via Fontsource —
  no Google Fonts. Sticky translucent header, contour-line SVG texture on
  pine bands and footer, layered shadows, hover lift, reduced-motion
  support.
- Article shell 1240px; hero breaks out to 1100px. Desktop ≥1100px gets a
  sticky table-of-contents sidebar; below that the TOC becomes wrap-around
  pill links. Text column capped ~800px, breakout elements (Quick Picks,
  comparison table, figures, related guides) use the full column.
- Quick Picks: compact responsive grid, 3 columns desktop / 2 tablet /
  1 mobile, small nowrap pill chips, each card anchors to its pick section.
- Components: Header, Footer, AffiliateDisclosure, ComparisonTable (zebra
  rows, contained scroll, sticky first column), ProsCons (two-column
  desktop, stacked mobile, ✓/✕ markers), QuickPicks, ArticleFigure, Faq,
  AuthorBox, Breadcrumbs, CategoryHub, RelatedGuides (image-thumb cards).
- Article template: breadcrumb, byline (research-based/hands-on,
  published/updated/last-checked), affiliate disclosure before
  recommendations, TOC, FAQ, sources, author box, Article + BreadcrumbList
  (+ FAQPage) JSON-LD.

## Images

- 35 licence-verified Wikimedia Commons photos in the central registry
  `src/lib/images.ts`; photographer/licence/source credits are listed at
  `/about/#photo-credits`. Gear photos are illustrative and captioned as
  such — they do not show the specific recommended product. Pakistan
  photos are authentic, correctly labelled destination photography.
- Use **direct `thumb.wikimedia.org` URLs only**. Never
  `commons.wikimedia.org/wiki/Special:FilePath/...` — its redirect chain
  broke image loading in a real browser (alt text only). Wikimedia serves
  only standard thumbnail widths (500/960/1280px); arbitrary widths 400.
- Delivery goes through the `optimized()` helper: weserv WebP (quality 78)
  with an `onerror` fallback to the direct Wikimedia URL, so images cannot
  break if the optimizer is blocked. Right-sized `srcset` segmentation:
  cards 480/640w, pillar/split media 640/960w, article figures and hero
  640/960/1280w, with accurate `sizes`, `loading="lazy"` +
  `decoding="async"` except heroes (eager + `fetchpriority="high"`),
  width/height to prevent layout shift, `referrerpolicy="no-referrer"`,
  and a preconnect to the image host. Measured at launch: homepage image
  weight 2.84 MB → 0.68 MB, boots article 0.99 MB → 0.49 MB.
- Homepage hero is still an optimized data URI in `src/assets/hero-image.ts`
  (~166 KB decoded) because snapshot pushes are text-only; the original
  `public/images/hero-alpine-trail.jpg` is kept locally. Replace with a
  committed image file when a binary push route is available.
  **Hero licensing/provenance is still unconfirmed.**

## Adding an article

1. Draft locally first: name work-in-progress files `*.draft.mdx`
   (gitignored, so they cannot be pushed to this public repo) and keep
   research notes in `docs/research/` (also gitignored, local-only).
   Drafts are excluded from production routes, listings, RSS and sitemap.
   To publish: finish verification, rename `*.draft.mdx` to `*.mdx`, set
   `draft: false`, add homepage/hub links, then push.
2. Fill frontmatter: `title`, `description`, `category`, `subcategory`,
   `pubDate`, `updatedDate`, `lastChecked`, `author`, `researchBased` /
   `handsOn`, `draft`, `heroImage`/`heroImageAlt`, `tags`, `faq`, `sources`.
3. Write with sourced evidence; use `QuickPicks`, `ComparisonTable`,
   `ProsCons` and `ArticleFigure` where they help the reader. Add 3+
   in-body licence-clear photos (registry + credits) and related-guide
   cross-links.
4. Only set `draft: false` when every placeholder is replaced with verified
   information and sources are cited.

## Editorial honesty rules (non-negotiable)

- No fabricated ratings, scores, prices, product specs, quotes, sales
  counts or hands-on testing claims.
- Label every guide hands-on only if genuinely used/walked; otherwise
  research-based, with method and limits stated.
- No “best” label without stated criteria and evidence. Reviewer
  disagreements are retained, not smoothed over.
- No trekking logistics (distances, elevation, permits, costs, transport,
  safety) presented as verified unless checked, sourced and dated.
- Affiliate disclosure before/near recommendations; affiliate links get
  `rel="sponsored"`; program-specific wording only if enrolled and exact.
- Validate topics against real search intent; substantial articles beat
  volume.

## Competitor findings (summary, 2026-12-20)

Full analysis is local-only at `docs/research/competitor-analysis.md`.

- **Switchback Travel** is the template model: quick-picks list, award
  headings, spec blocks, “tested & dismissed”, no numeric ratings — proof
  the honesty model works commercially.
- **SectionHiker** is the winnable keyword model: single-author long-tail,
  price-capped variants. Head terms are hubs; win with long-tail and
  versus pages (e.g. boots for wide feet, Atmos vs Paragon, Pakistan
  packing list, permits explained).
- Consensus: 8–13 picks per guide, budget+premium ladder, dated update
  logs, named authors, many images per article.
- Monetization: **REI/brand-direct via Impact and AvantLink before Amazon**
  (international payout suits Pakistan; Amazon outdoors rate is low and
  needs qualifying sales fast). Trust pages (author bio/contact) first.
- Pakistan competitors are operator-guide hybrids with observable factual
  errors; nobody offers route maps/elevation profiles — open
  differentiation.

## Launch checklist

- [x] GitHub repo created (public, required for Vercel deploy) and pushed.
- [x] Vercel project connected; pushes to `main` auto-deploy.
- [x] Domain connected: apex primary, `www` 308 → apex, HTTPS live.
- [x] 8 launch articles published; sitemap, robots.txt and RSS verified.
- [x] Article layout + image delivery QA (responsive grid, in-body photos,
      WebP compression, fallbacks).
- [x] Author: Abu Sufyan (bio/photo from abusufyan.xyz, author page live).
- [ ] Contact email (none publicly listed on abusufyan.xyz).
- [ ] Hero image licensing/provenance + committed image file.
- [ ] Trademark check for “Route & Rucksack” (WIPO / IPO Pakistan).
- [ ] Google Search Console: verify property, submit
      `https://routeandrucksack.site/sitemap-index.xml`.
- [x] GA4 installed 2026-12-20: measurement ID `G-MQ9T8NBL1S` (account
      421545735, property 571101551), gtag.js in `BaseLayout.astro`
      production-only with `anonymize_ip`; `PUBLIC_GA4_MEASUREMENT_ID`
      env var overrides the hardcoded public default.
- [ ] Check Vercel plan terms for commercial/affiliate use.
- [ ] Affiliate applications: AvantLink + Impact (REI/Osprey/Patagonia)
      first, Amazon later.
- [ ] Privacy/terms confirmation against tools actually used.
- [ ] Domain renewal watch: `.site` renewal price can jump in year two —
      note Hostinger expiry and set a reminder. Secure
      `routeandrucksack.com` later if affordable and redirect it.
- [ ] Registrar/hosting account security: 2FA on Hostinger, GitHub, Vercel.
