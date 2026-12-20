# Route & Rucksack

Astro + MDX content site for **routeandrucksack.site** — international hiking
gear guides (~65% of editorial output) paired with Pakistan trekking guides
(~35%). Tagline: “Smarter gear choices. Better trails, wherever you go.”

Status: **pre-launch preview.** The custom domain is not connected, DNS is
unchanged, and no analytics IDs are configured. The domain was purchased at
Hostinger; hosting is planned on Vercel (Vercel cannot run a standard
WordPress install, which is why this is a static Astro site). Do not connect
the custom domain until Ryan approves launch steps.

**This repository is public** — that is required to deploy on Vercel
without a premium plan. Therefore: no secrets in the repo (ever), and
research notes (`docs/research/`) and unpublished drafts stay local-only
(see `.gitignore`). Articles are pushed only when publish-ready.

## Local development

```bash
npm install
npm run dev      # local dev server (draft guides visible)
npm run build    # production build to dist/ (drafts excluded)
npm run preview  # preview the production build
npm run check    # Astro/TypeScript diagnostics
```

Site URL is set to `https://routeandrucksack.site` in `astro.config.mjs`,
with `trailingSlash: 'always'` so canonicals, sitemap and internal links agree.

## Project structure

- `src/pages/` — homepage, category hubs (`/gear-reviews/`, `/buying-guides/`,
  `/pakistan-treks/`, `/hiking-tips/`), trust pages, 404, RSS.
- `src/content/guides/` — MDX guides (content collection, schema in
  `src/content.config.ts`).
- `src/pages/guides/[...slug].astro` — article template: breadcrumb, byline
  (research-based/hands-on, published/updated/last-checked), affiliate
  disclosure before recommendations, table of contents, FAQ, sources,
  author box, Article + BreadcrumbList (+ FAQPage) JSON-LD.
- `src/components/` — Header, Footer, AffiliateDisclosure, ComparisonTable
  (mobile contained-scroll, sticky first column), ProsCons, QuickPicks, Faq,
  AuthorBox, Breadcrumbs, CategoryHub.
- `src/assets/hero-image.ts` — homepage hero, temporarily embedded as an
  optimized data URI for the initial preview because the first repository
  upload was text-only. The original `public/images/hero-alpine-trail.jpg`
  is kept locally but is not in the repository yet; replace the data URI
  with a committed image file (GitHub web upload or a normal `git push`)
  before launch. **Image licensing/provenance still needs Ryan's
  confirmation before launch**; do not ship the mockup screenshots as site
  imagery.

## Adding an article

1. Draft locally first: name work-in-progress files `*.draft.mdx` (gitignored,
   so they cannot be pushed to this public repo) and keep research notes in
   `docs/research/` (also gitignored, local-only). The Best Hiking Gloves
   draft (`src/content/guides/best-hiking-gloves.mdx`, `draft: true`) is
   likewise local-only and gitignored by exact path. Drafts are excluded
   from production routes, listings, RSS and the sitemap. To publish: finish
   verification, remove the draft's `.gitignore` line (or rename
   `*.draft.mdx` to `*.mdx`), set `draft: false`, then push.
2. Fill frontmatter: `title`, `description`, `category`, `subcategory`,
   `pubDate`, `updatedDate`, `lastChecked`, `author`, `researchBased` /
   `handsOn`, `draft`, `heroImage`/`heroImageAlt`, `tags`, `faq`, `sources`.
3. Write the guide with sourced evidence. Use the `QuickPicks`,
   `ComparisonTable` and `ProsCons` components where they help the reader.
4. Only set `draft: false` when every bracketed placeholder is replaced with
   verified information and sources are cited.

## Editorial honesty rules (non-negotiable)

- No fabricated ratings, scores, prices, product specs, quotes, sales counts
  or hands-on testing claims.
- Label every guide hands-on only if genuinely used/walked; otherwise
  research-based, with method and limits stated.
- No “best” label without stated criteria and evidence.
- No trekking logistics (distances, elevation, permits, costs, transport,
  safety) presented as verified unless actually checked, sourced and dated.
- Affiliate disclosure before/near recommendations; affiliate links get
  `rel="sponsored"`; program-specific wording only if enrolled and exact.
- Validate topics against real search intent before writing; 4 substantial
  articles/month beats volume. Publish 8–10 original articles before applying
  to affiliate programs.

## Deployment checklist (later — none of this is done yet)

- [ ] Confirm image licensing/provenance for the hero and any future photos.
- [ ] Trademark check for “Route & Rucksack” (WIPO / IPO Pakistan) before
      investing further in the brand.
- [x] Create GitHub repo (public, required for Vercel Hobby deploy) and push.
- [ ] Connect the repo to a Vercel project (needs netizenlabs team
      authorization or a manual dashboard import).
- [ ] Check Vercel plan terms for commercial/affiliate use before relying on
      a free tier.
- [ ] In Vercel, add `routeandrucksack.site` and `www.routeandrucksack.site`;
      set the non-www domain as primary with www redirecting to it.
- [ ] In Hostinger DNS, add exactly the records Vercel instructs (typically an
      A record for the apex and a CNAME for www); wait for propagation and
      confirm HTTPS on both versions.
- [ ] Replace bracketed placeholders: author name/bio/photo (About, bylines),
      contact email/form (Contact), privacy details matching tools actually
      used, terms review.
- [ ] Google Search Console: verify the domain property via DNS TXT, submit
      `https://routeandrucksack.site/sitemap-index.xml` after launch.
- [ ] GA4: create property, set `PUBLIC_GA4_MEASUREMENT_ID` in Vercel env
      vars (see `.env.example`; no ID is invented in code).
- [ ] Domain renewal watch: note the Hostinger expiry date and renewal price
      (`.site` renewals can jump sharply in year two); set a reminder well
      before expiry. Secure `routeandrucksack.com` later if affordable and
      redirect it.
- [ ] Registrar/hosting account security: 2FA on Hostinger, GitHub, Vercel.
- [ ] Pre-launch QA: mobile hero crop (hiker visible), article comparison
      table scroll, menu, forms actually deliver, broken links, canonicals,
      sitemap contains only published pages, 404 page.

## Inputs still needed from Ryan

- Author name, bio and photo; contact email (and whether a form is wanted).
- Confirmation of hero image licensing/provenance, plus any original Pakistan
  trek photography available for the trek section.
- Domain expiry date and renewal price from Hostinger; Vercel plan (commercial
  use check); GitHub account/repo name preference.
- Trademark check outcome; affiliate programs to apply to once 8–10 articles
  are live; newsletter provider if/when a signup is added.
