import en from '@/i18n/en';
import ar from '@/i18n/ar';
import ms from '@/i18n/ms';
import ur from '@/i18n/ur';

export const defaultLang = 'en' as const;
export const showDefaultLang = false;

export const languages = {
  en: 'English',
  ar: 'العربية',
  ms: 'Bahasa Melayu',
  ur: 'اردو',
} as const;

export type UIKey = keyof typeof en;

/**
 * Locale dicts beyond `en` may be partial — missing keys fall back to
 * English in `useTranslations`.
 */
export const ui: Record<'en' | 'ar' | 'ms' | 'ur', Partial<Record<UIKey, string>>> & {
  en: Record<UIKey, string>;
} = {
  en,
  ar,
  ms,
  ur,
};

export type UI = typeof ui;

/** The languages the site has pages in. */
export type SiteLocale = keyof UI;
export const siteLocales = Object.keys(ui) as SiteLocale[];

/** Docs and the privacy policy are written per language; these have them. */
const FULL_LOCALES: SiteLocale[] = ['en', 'ar'];
const PARTIAL_ROUTE = /^\/(docs(\/.*)?|privacy)\/?$/;

export const localesFor = (route: string): SiteLocale[] =>
  PARTIAL_ROUTE.test(route) ? FULL_LOCALES : siteLocales;
