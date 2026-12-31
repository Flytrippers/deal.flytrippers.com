import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { site } from './src/config/site.ts';

/**
 * Only paths listed in site.indexablePaths are emitted to sitemap.xml.
 * Keep that list in sync with pages that set noindex: false.
 */
function isIndexable(pageUrl) {
  const pathname = new URL(pageUrl).pathname;
  const normalized = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return site.indexablePaths.includes(normalized);
}

export default defineConfig({
  site: site.url,
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: isIndexable,
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en-CA',
          fr: 'fr-CA',
          es: 'es-MX',
        },
      },
    }),
  ],
});
