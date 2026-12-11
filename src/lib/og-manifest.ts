// One list drives og-render, gen-og.ts and the og:image lookup in Layout.astro.

import { readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import en from '@/i18n/en';
import ar from '@/i18n/ar';
import ms from '@/i18n/ms';
import ur from '@/i18n/ur';

export type OgTheme = 'light' | 'dark';
export type OgLocale = 'en' | 'ar' | 'ms' | 'ur';

export type OgEntry = {
  // Also the output path: public/og/<slug>.png.
  slug: string;
  locale: OgLocale;
  theme: OgTheme;
  section?: string;
  title: string;
  subtitle?: string;
};

type Key = keyof typeof en;
const STRINGS: Record<OgLocale, Record<string, string>> = { en, ar, ms, ur };
const LOCALES: OgLocale[] = ['en', 'ar', 'ms', 'ur'];

type PageDef = { slug: string; theme: OgTheme; section?: Key; title: Key; subtitle?: Key };

// Pages every locale has. Keys are the page's own h1, so the image matches it.
const PAGES: PageDef[] = [
  { slug: 'index', theme: 'dark', title: 'home.hero.line1', subtitle: 'home.hero.line2' },
  { slug: 'download', theme: 'light', section: 'nav.download', title: 'dl.title', subtitle: 'dl.title2' },
  { slug: 'open', theme: 'dark', section: 'nav.open', title: 'stub.open.title' },
  { slug: 'privacy-stance', theme: 'dark', section: 'nav.stance', title: 'pp.title', subtitle: 'pp.title2' },
];

// The privacy policy's h1 lives in its page, not in i18n.
const PRIVACY: Partial<Record<OgLocale, string>> = { en: 'Privacy Policy', ar: 'سياسة الخصوصية' };

// gen-og.ts runs outside Astro, so docs titles come from the files.
const DOCS_DIR = resolve(process.cwd(), 'src/content/docs');
const frontmatter = (file: string, field: string): string | undefined => {
  const head = readFileSync(file, 'utf8').split(/^---$/m)[1] ?? '';
  const raw = head.match(new RegExp(`^${field}:\\s*(.+)$`, 'm'))?.[1]?.trim();
  return raw?.replace(/^(["'])(.*)\1$/, '$2');
};
const docs = (locale: OgLocale): OgEntry[] => {
  let files: string[];
  try {
    files = readdirSync(resolve(DOCS_DIR, locale)).filter((f) => f.endsWith('.md'));
  } catch {
    return [];
  }
  return files.flatMap((f) => {
    const file = resolve(DOCS_DIR, locale, f);
    const title = frontmatter(file, 'title');
    if (!title || frontmatter(file, 'published') === 'false') return [];
    return [{
      slug: `${locale}/docs/${f.replace(/\.md$/, '')}`,
      locale,
      theme: 'light' as const,
      section: STRINGS[locale]['nav.docs'],
      title,
    }];
  });
};

const buildEntries = (): OgEntry[] =>
  LOCALES.flatMap((locale) => {
    const t = STRINGS[locale];
    const pages: OgEntry[] = PAGES.map((p) => ({
      slug: `${locale}/${p.slug}`,
      locale,
      theme: p.theme,
      section: p.section && t[p.section],
      title: t[p.title],
      subtitle: p.subtitle && t[p.subtitle],
    }));
    const privacy = PRIVACY[locale];
    if (privacy) pages.push({ slug: `${locale}/privacy`, locale, theme: 'light', title: privacy });
    return [...pages, ...docs(locale)];
  });

export const OG_MANIFEST: OgEntry[] = buildEntries();
const SLUGS = new Set(OG_MANIFEST.map((e) => e.slug));

// The public OG path for a site path, falling back to the locale's home image.
export const ogPathFor = (sitePath: string, locale: OgLocale): string => {
  const cleaned = sitePath.replace(/^\/(ar|ms|ur)\//, '/').replace(/\/$/, '').replace(/^\//, '');
  const key = `${locale}/${cleaned === '' ? 'index' : cleaned}`;
  return `/og/${SLUGS.has(key) ? key : `${locale}/index`}.png`;
};
