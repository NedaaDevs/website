import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import { referralLinks } from './src/lib/referral';
import { dropTitle } from './src/lib/drop-title';
import { isFallbackPath } from './src/i18n/routes';

const SITE = 'https://nedaa.app';

export default defineConfig({
  site: SITE,
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => !isFallbackPath(new URL(page).pathname),
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', ar: 'ar', ms: 'ms', ur: 'ur' },
      },
    }),
  ],
  markdown: {
    processor: satteri({ hastPlugins: [dropTitle(), referralLinks(new URL(SITE).hostname)] }),
  },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'ar', 'ms', 'ur'],
    fallback: { ms: 'en', ur: 'en' },
    routing: { prefixDefaultLocale: false, fallbackType: 'redirect' },
  },
  build: {
    inlineStylesheets: 'always',
    assets: '_astro',
  },
  // Prose wraps mid-sentence, so an inline element often starts a source line.
  // HTML-aware compression keeps the space before it; JSX rules would fuse it
  // into the preceding word.
  compressHTML: true,
  devToolbar: { enabled: true },
});
