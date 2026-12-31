/**
 * Site-wide constants for deal.flytrippers.com
 *
 * Note: deals.flytrippers.com (with an “s”) is reserved for newsletter email
 * (Zoho MX / SPF / DKIM) and must not be used for this landing-pages site.
 *
 * URL structure matches flytrippers.com: English at the root (no /en/ prefix),
 * French under /fr/, Spanish under /es/.
 *
 * GA4_MEASUREMENT_ID was taken from the live flytrippers.com homepage source
 * (script id="ga4-script-js", gtag config G-EG822VP576) on 2026-12-30.
 * If this ID ever changes on the main site, update it here.
 */
export const site = {
  /** Canonical production origin (no trailing slash). */
  url: 'https://deal.flytrippers.com',

  locales: ['en', 'fr', 'es'] as const,

  brand: {
    name: 'Flytrippers',
    taglineEn: 'Travel for less',
    taglineFr: 'Voyagez pour moins cher',
    taglineEs: 'Viaja por menos',
    mainSiteEn: 'https://flytrippers.com/',
    mainSiteFr: 'https://flytrippers.com/fr/',
    mainSiteEs: 'https://flytrippers.com/es/',
    logoSrc: '/images/flytrippers-logo.svg',
    /**
     * Header logo link policy for ad landers:
     * intentionally unlinked so visitors are not nudged off the landing page.
     * Legal / trust exits live only in the trimmed footer.
     */
    headerLogoLinksToMainSite: false,
  },

  /**
   * Legal / trust links on flytrippers.com.
   * Spanish dedicated legal URLs do not exist on the live site (they redirect to
   * English), so ES falls back to the English pages — same as the ES footer on
   * flytrippers.com. FR has matching pages.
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
    es: {
      about: 'https://flytrippers.com/about-us/',
      contact: 'https://flytrippers.com/contact-flytrippers/',
      terms: 'https://flytrippers.com/terms-conditions/',
      privacy: 'https://flytrippers.com/privacy-data-protection-and-cookie-policy/',
      affiliateDisclosure: 'https://flytrippers.com/terms-conditions/',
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

export type Lang = (typeof site.locales)[number];

/** BCP 47 / hreflang tags matching flytrippers.com (es-MX on the main site). */
export const hreflang: Record<Lang, string> = {
  en: 'en-CA',
  fr: 'fr-CA',
  es: 'es-MX',
};

export const htmlLang: Record<Lang, string> = {
  en: 'en-CA',
  fr: 'fr-CA',
  es: 'es-MX',
};

export const ogLocale: Record<Lang, string> = {
  en: 'en_CA',
  fr: 'fr_CA',
  es: 'es_MX',
};

/** Home path for a locale (English is the site root). */
export function localeHome(lang: Lang): string {
  return lang === 'en' ? '/' : `/${lang}/`;
}

export function absoluteUrl(pathname: string): string {
  const path = pathname.startsWith('/') ? pathname : `/${pathname}`;
  if (path === '/') return `${site.url}/`;
  return `${site.url}${path.endsWith('/') ? path : `${path}/`}`;
}

/** Map of locale → site-relative twin path for a page set. */
export type TwinMap = Record<Lang, string>;
