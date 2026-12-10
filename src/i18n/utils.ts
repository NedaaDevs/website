import { ui, defaultLang, showDefaultLang, localesFor, type SiteLocale, type UIKey } from '@/i18n/ui';
import { isRTL, type Locale } from '@/i18n/types';

export { isRTL, type Locale } from '@/i18n/types';
export { defaultLang, languages, localesFor, siteLocales, type SiteLocale } from '@/i18n/ui';

/** Narrows `Astro.currentLocale` to a locale the site has strings for. */
export const siteLocale = (locale: string | undefined): SiteLocale =>
  locale && locale in ui ? (locale as SiteLocale) : defaultLang;

/** The path without its language prefix. */
export const stripLocale = (pathname: string): string => {
  const [, first, ...rest] = pathname.split('/');
  return first !== defaultLang && first in ui ? `/${rest.join('/')}` : pathname;
};

export const useTranslations =
  (lang: SiteLocale) =>
  (key: UIKey): string =>
    ui[lang][key] ?? ui[defaultLang][key];

/**
 * Internal links end in a slash, as the built routes and canonicals do.
 * A page the language does not have links to the English one.
 */
export const useTranslatedPath =
  (lang: SiteLocale) =>
  (path: string, l: SiteLocale = lang): string => {
    const [route, hash = ''] = path.split('#');
    const clean = route.replace(/^\/+|\/+$/g, '');
    const target = localesFor(`/${clean}`).includes(l) ? l : defaultLang;
    const base = !showDefaultLang && target === defaultLang ? '' : `/${target}`;
    return `${base}/${clean ? `${clean}/` : ''}${hash ? `#${hash}` : ''}`;
  };

/**
 * A secondary page's title: its name, then the name of the app as the page's language
 * writes it, unless the page's name already says it.
 */
export const pageTitle = (lang: SiteLocale, name: string): string => {
  const brand = useTranslations(lang)('site.brand');
  const own = name.replace(/\.$/, '');
  return own.includes(brand) ? own : `${own} · ${brand}`;
};

export const dirFor = (lang: Locale): 'rtl' | 'ltr' => (isRTL(lang) ? 'rtl' : 'ltr');
