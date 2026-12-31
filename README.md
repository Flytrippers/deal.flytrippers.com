# deal.flytrippers.com

Static marketing landing pages for [Flytrippers](https://flytrippers.com) (Canadian; English, French, Spanish). Mostly travel credit card offers for paid-ad traffic; other offers later.

Built with **Astro** (`output: 'static'`), deployed to **Cloudflare Pages** with Git integration.

> **Domain note:** use **`deal.flytrippers.com`** (no “s”). **`deals.flytrippers.com`** is reserved for the newsletter’s email-sending domain (Zoho MX, SPF, DKIM) and must not be pointed at this Pages project.

## Current status (temporary placeholder)

The visible site is a **domain-check placeholder** so Kevin can verify DNS once it is switched:

- `/`, `/fr/`, and `/es/` show only the Flytrippers logo centered on the page (`noindex`).
- Header: logo only (no navigation). The logo is **not a link**, so ad visitors are not nudged off the lander. Legal exits live in the footer.
- Footer: trimmed legal/trust links to flytrippers.com (About, Contact, Terms, Privacy, Affiliate disclosure), copyright, and an EN/FR/ES switch. No newsletter, social, or category browse links.
- Example card-offer templates remain under `/example-card-offer/`, `/fr/exemple-offre-carte/`, and `/es/ejemplo-oferta-tarjeta/` (also `noindex`) as secondary demos of the optional page blocks.

## Requirements

- Node.js **20+** (this repo pins Node 20 via `.nvmrc` and `.node-version`)

## Quick start

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
```

Confirm the Pages output after a build:

```bash
npm run pages:check
```

Preview the built `dist` with Pages routing locally (redirects, 404, `_headers`):

```bash
npm run pages:dev
```

## URL & language rules

URL structure matches [flytrippers.com](https://flytrippers.com): English is implicit at the root; other languages use a prefix.

| Path | Behavior |
|------|----------|
| `/` | English home (placeholder). No redirect. |
| `/…` | English pages (no `/en/` prefix) |
| `/fr/…` | French pages |
| `/es/…` | Spanish pages |
| `/en/` and `/en/*` | **301** to the root equivalents (via `public/_redirects`). Query strings such as UTMs are kept. |

Unknown paths serve Astro’s `404.html`. Pages does this automatically when that file is in the build output.

Every content page should declare its language twins via `twins` on `BaseLayout` (a map of `en` / `fr` / `es` paths). The layout emits `hreflang` (`en-CA`, `fr-CA`, `es-MX`, plus `x-default` → English) and the footer language switcher. Canonical / absolute URLs use `https://deal.flytrippers.com` from `src/config/site.ts`.

Spanish legal/trust footer links fall back to the English flytrippers.com pages (dedicated ES legal URLs do not exist on the live site — same pattern as the main site’s ES footer). French has matching pages.

## Per-page options (`BaseLayout`)

All optional content blocks are **off by default**. Kevin turns them on page by page.

| Prop | Default | Purpose |
|------|---------|---------|
| `noindex` | `true` | Emits `noindex, nofollow`. Set `false` only when the page should be indexed. |
| `twins` | required | `{ en, fr, es }` paths for hreflang + footer switch. English path has no `/en/` prefix. |
| `variant` | `'content'` | `'placeholder'` = empty centered logo page. |
| `showDisclosure` | `false` | On-page affiliate disclosure block. |
| `issuerTerms` | omit | Issuer / legal terms paragraph. |
| `updatedOn` | omit | ISO date `YYYY-MM-DD` → localized “Updated on”. |
| `cta` | omit | `{ href, label }` primary button with `rel="sponsored nofollow"`. |
| `isExample` / `exampleBanner` | off | Yellow “example data” banner for placeholders. |

**Indexing checklist** when `noindex: false`:

1. Set `noindex={false}` on the page (canonical URL is emitted automatically).
2. Add the EN, FR, and ES paths to `site.indexablePaths` in [`src/config/site.ts`](src/config/site.ts) so they appear in the sitemap.

## How to add a new landing page

1. Create three twins, e.g.:
   - English (root): `src/pages/my-offer.astro` → `/my-offer/`
   - French: `src/pages/fr/mon-offre.astro` → `/fr/mon-offre/`
   - Spanish: `src/pages/es/mi-oferta.astro` → `/es/mi-oferta/`
2. Copy from `src/pages/example-card-offer.astro` (optional blocks demo) and its FR/ES twins.
3. Pass the same `twins` map on every page:

   ```astro
   const twins = {
     en: '/my-offer/',
     fr: '/fr/mon-offre/',
     es: '/es/mi-oferta/',
   };
   ```

4. Leave optional blocks off unless needed; keep `noindex={true}` for ad-only landers.
5. Run `npm run build` and spot-check `/my-offer/`, `/fr/mon-offre/`, and `/es/mi-oferta/`.

Shared chrome: `src/layouts/BaseLayout.astro`. Brand + GA4 + legal URLs: `src/config/site.ts`. UI strings: `src/i18n/ui.ts`.

## Analytics (GA4)

- Measurement ID: **`G-EG822VP576`** (same as flytrippers.com; confirmed in the live site source on 2026-12-30).
- `cookie_domain`: **`.flytrippers.com`** so sessions continue across subdomains.
- UTM query parameters are left on the page URL for GA4 attribution.
- Constant: `site.ga4.measurementId` in `src/config/site.ts`.

## Cloudflare Pages settings

Pages project name: **`deal-flytrippers-com`**.

Connect this GitHub repo in Cloudflare Pages (Git integration). Production branch: `main`.

| Setting | Value |
|---------|--------|
| Framework preset | Astro (or none) |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node | **20** — already pinned by `.nvmrc` / `.node-version`. Optionally also set the Pages build env var **`NODE_VERSION`** to `20`. |
| Root directory | `/` (repo root) |

`wrangler.jsonc` uses the Pages format (`pages_build_output_dir: "./dist"`). Git deploys do not need `npx wrangler deploy`.

### Custom domain (Route 53)

`flytrippers.com` DNS is on AWS Route 53. Pages custom domains work with an external CNAME; Workers custom domains need the zone on Cloudflare.

1. After the first production deploy, open the Pages project **`deal-flytrippers-com`** → **Custom domains** → **Set up a custom domain** → `deal.flytrippers.com`. Add the domain in the Pages project **before** (or at the same time as) the DNS record. A CNAME alone, without attaching the domain in Pages, returns a Cloudflare `522`.
2. In Route 53, create:

   | Type | Name | Value |
   |------|------|--------|
   | CNAME | `deal` | `deal-flytrippers-com.pages.dev` |

3. Wait for Pages to issue the certificate, then confirm `https://deal.flytrippers.com` serves the site.

Do **not** point `deals.flytrippers.com` here — that hostname stays on email DNS (Zoho).

Preview URLs (`*.pages.dev` and `<hash>.deal-flytrippers-com.pages.dev`) send `X-Robots-Tag: noindex` via `public/_headers` so they are not indexed.

Docs: [Pages Git integration](https://developers.cloudflare.com/pages/configuration/git-integration/) · [Build configuration](https://developers.cloudflare.com/pages/configuration/build-configuration/) · [Custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/) · [Redirects](https://developers.cloudflare.com/pages/configuration/redirects/) · [Serving / 404](https://developers.cloudflare.com/pages/configuration/serving-pages/).

## Brand notes

- Logo: `public/images/flytrippers-logo.svg`
- Accent: `#0099FF`
- Fonts: Questrial + Roboto (main site)
