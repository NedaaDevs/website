import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import { referralLinks } from './src/lib/referral';
import { dropTitle } from './src/lib/drop-title';
import { isFallbackPath } from './src/i18n/routes';
import { docDates } from './src/lib/doc-dates';

const SITE = 'https://nedaa.app';
const DOC_DATES = docDates();

// The Latin files cover Latin only, so an Arabic word on an English page
// falls through to the Arabic family. The Arabic files carry ASCII too.
type Ranges = [string, ...string[]];
const LATIN_RANGE: Ranges = ['U+0020-007E', 'U+00A0-017F', 'U+02BB-02BF', 'U+1E00-1EFF', 'U+2010-2026', 'U+2190-2194', 'U+2212', 'U+2260'];
const [FIRST_WEIGHT, ...WEIGHTS] = [400, 500, 600, 700];
const variant = (file: string, unicodeRange?: Ranges) => (weight: number) => ({
  src: [`./src/assets/fonts/${file}-${weight}.woff2`] as [string],
  weight,
  style: 'normal' as const,
  unicodeRange,
});
type FontVariant = ReturnType<ReturnType<typeof variant>>;
const variants = (file: string, unicodeRange?: Ranges): [FontVariant, ...FontVariant[]] => {
  const at = variant(file, unicodeRange);
  return [at(FIRST_WEIGHT), ...WEIGHTS.map(at)];
};

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => !isFallbackPath(new URL(page).pathname),
      serialize: (item) => {
        const lastmod = DOC_DATES.get(new URL(item.url).pathname);
        return lastmod ? { ...item, lastmod } : item;
      },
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
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'IBM Plex Sans',
      cssVariable: '--font-plex',
      fallbacks: [],
      options: { variants: variants('plex-sans', LATIN_RANGE) },
    },
    {
      provider: fontProviders.local(),
      name: 'IBM Plex Sans Arabic',
      cssVariable: '--font-plex-arabic',
      options: { variants: variants('plex-sans-arabic') },
    },
  ],
  build: {
    inlineStylesheets: 'always',
  },
  // Prose wraps mid-sentence, so an inline element often starts a source line.
  // HTML-aware compression keeps the space before it; JSX rules would fuse it
  // into the preceding word.
  compressHTML: true,
});
