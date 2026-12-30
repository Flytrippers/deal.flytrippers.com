# deals.flytrippers.com

Static marketing landing pages for [Flytrippers](https://flytrippers.com) (Canadian, bilingual). Mostly travel credit card offers for paid-ad traffic; other offers later.

Built with **Astro** (`output: 'static'`), deployed to **Cloudflare Workers** with static assets (not legacy Pages).

## Current status (temporary placeholder)

The visible site is a **domain-check placeholder** so Kevin can verify DNS once it is switched:

- `/`, `/en/`, and `/fr/` show only the Flytrippers logo centered on the page (`noindex`).
- Header: logo only (no navigation). The logo is **not a link**, so ad visitors are not nudged off the lander. Legal exits live in the footer.
- Footer: trimmed legal/trust links to flytrippers.com (About, Contact, Terms, Privacy, Affiliate disclosure), copyright, and an EN/FR switch. No newsletter, social, or category browse links.
- Example card-offer templates remain under `/en/example-card-offer/` and `/fr/exemple-offre-carte/` (also `noindex`) as secondary demos of the optional page blocks.

## Requirements

- Node.js **20+**

## Quick start

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
```

Dry-run the Cloudflare deploy package (no upload):

```bash
npm run deploy:dry-run
```

## URL & language rules

| Path | Behavior |
|------|----------|
| `/` | Redirects to `/en/` (302 via Astro HTML + `public/_redirects` on Workers). Deterministic default for ad traffic. |
| `/en/…` | English pages |
| `/fr/…` | French pages |

Every content page should declare its twin via `twinPath` on `BaseLayout`. The layout emits `hreflang` (`en-CA`, `fr-CA`, `x-default`) and the footer language switcher.

## Per-page options (`BaseLayout`)

All optional content blocks are **off by default**. Kevin turns them on page by page.

| Prop | Default | Purpose |
|------|---------|---------|
| `noindex` | `true` | Emits `noindex, nofollow`. Set `false` only when the page should be indexed. |
| `twinPath` | required | Path of the other-language twin for hreflang + footer switch. |
| `variant` | `'content'` | `'placeholder'` = empty centered logo page. |
| `showDisclosure` | `false` | On-page affiliate disclosure block. |
| `issuerTerms` | omit | Issuer / legal terms paragraph. |
| `updatedOn` | omit | ISO date `YYYY-MM-DD` → localized “Updated on”. |
| `cta` | omit | `{ href, label }` primary button with `rel="sponsored nofollow"`. |
| `isExample` / `exampleBanner` | off | Yellow “example data” banner for placeholders. |

**Indexing checklist** when `noindex: false`:

1. Set `noindex={false}` on the page (canonical URL is emitted automatically).
2. Add **both** EN and FR paths to `site.indexablePaths` in [`src/config/site.ts`](src/config/site.ts) so they appear in the sitemap.

## How to add a new landing page

1. Create twins, e.g. `src/pages/en/my-offer.astro` and `src/pages/fr/mon-offre.astro`.
2. Copy from `src/pages/en/example-card-offer.astro` (optional blocks demo).
3. Point each page’s `twinPath` at the other.
4. Leave optional blocks off unless needed; keep `noindex={true}` for ad-only landers.
5. Run `npm run build` and spot-check both URLs.

Shared chrome: `src/layouts/BaseLayout.astro`. Brand + GA4 + legal URLs: `src/config/site.ts`.

## Analytics (GA4)

- Measurement ID: **`G-EG822VP576`** (same as flytrippers.com; confirmed in the live site source on 2026-12-30).
- `cookie_domain`: **`.flytrippers.com`** so sessions continue across subdomains.
- UTM query parameters are left on the page URL for GA4 attribution.
- Constant: `site.ga4.measurementId` in `src/config/site.ts`.

## Cloudflare Workers settings

Worker name: **`deals-flytrippers-com`** (see `wrangler.jsonc`).

| Setting | Value |
|---------|--------|
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Assets directory | `./dist` |
| 404 handling | `not_found_handling: "404-page"` (serves Astro’s `404.html`) |

Docs: [Workers static assets](https://developers.cloudflare.com/workers/static-assets/) · [SSG / custom 404](https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/).

Attach the custom domain `deals.flytrippers.com` in the Cloudflare dashboard after the first deploy.

## Brand notes

- Logo: `public/images/flytrippers-logo.svg`
- Accent: `#0099FF`
- Fonts: Questrial + Roboto (main site)
