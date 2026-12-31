/**
 * Site-wide constants for deal.flytrippers.com
 *
 * Note: deals.flytrippers.com (with an “s”) is reserved for newsletter email
 * (Zoho MX / SPF / DKIM) and must not be used for this landing-pages site.
 *
 * GA4_MEASUREMENT_ID was taken from the live flytrippers.com homepage source
 * (script id="ga4-script-js", gtag config G-EG822VP576) on 2026-12-30.
 * If this ID ever changes on the main site, update it here.
 */
export const site = {
  /** Canonical production origin (no trailing slash). */
  url: 'https://deal.flytrippers.com',

  brand: {
    name: 'Flytrippers',
    taglineEn: 'Travel for less',
    taglineFr: 'Voyagez pour moins cher',
    mainSiteEn: 'https://flytrippers.com/',
    mainSiteFr: 'https://flytrippers.com/fr/',
    logoSrc: '/images/flytrippers-logo.svg',
    /**
     * Header logo link policy for ad landers:
     * intentionally unlinked so visitors are not nudged off the landing page.
     * Legal / trust exits live only in the trimmed footer.
     */
    headerLogoLinksToMainSite: false,
  },

  /**
   * Legal / trust links on flytrippers.com (matching language where available).
   * Affiliate disclosure lives as a section inside Terms & Conditions on the main site,
   * so the footer “Affiliate disclosure” link points at Terms.
   */
  legal: {
    en: {
      about: 'https://flytrippers.com/about-us/',
      contact: 'https://flytrippers.com/contact-flytrippers/',
      terms: 'https://flytrippers.com/terms-conditions/',
      privacy: 'https://flytrippers.com/privacy-data-protection-and-cookie-policy/',
      /** Same page as terms — Affiliate Disclosure is a heading there. */
      affiliateDisclosure: 'https://flytrippers.com/terms-conditions/',
    },
    fr: {
      about: 'https://flytrippers.com/fr/a-propos/',
      contact: 'https://flytrippers.com/fr/contact/',
      terms: 'https://flytrippers.com/fr/conditions-dutilisation/',
      privacy:
        'https://flytrippers.com/fr/politique-de-confidentialite-de-protection-des-donnees-et-des-cookies/',
      affiliateDisclosure: 'https://flytrippers.com/fr/conditions-dutilisation/',
    },
  },

  /**
   * GA4 — same property as flytrippers.com so paid-ad sessions can continue
   * across the main site and this deal subdomain.
   */
  ga4: {
    // CONFIG: GA4 measurement ID (from flytrippers.com)
    measurementId: 'G-EG822VP576',
    cookieDomain: '.flytrippers.com',
  },

  /**
   * Opt-in sitemap allowlist. Paths must use a trailing slash and match pages
   * that set `noindex: false`. Placeholder + example pages stay out by default.
   */
  indexablePaths: [] as string[],
} as const;

export type Lang = 'en' | 'fr';

export function absoluteUrl(pathname: string): string {
  const path = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `${site.url}${path.endsWith('/') ? path : `${path}/`}`;
}

export function localeHome(targetLang: Lang): string {
  return `/${targetLang}/`;
}
