import type { Locale } from '@/i18n/types';

const bcp47 = (lang: Locale): string =>
  ({ en: 'en-US', ar: 'ar-SA', ms: 'ms-MY', ur: 'ur-PK' })[lang];

export const relativeDays = (lang: Locale, isoDate: string, now: Date = new Date()): string => {
  const ms = now.getTime() - new Date(isoDate).getTime();
  const days = Math.round(ms / 86_400_000);
  const rtf = new Intl.RelativeTimeFormat(bcp47(lang), { numeric: 'auto' });
  return rtf.format(-days, 'day');
};

// Dates print in Western digits in every language, and in UTC so a build
// machine west of Greenwich does not show the day before.
export const hijriDate = (lang: Locale, when: Date = new Date()): string => {
  const fmt = new Intl.DateTimeFormat(`${bcp47(lang)}-u-ca-islamic-umalqura-nu-latn`, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
  return fmt.format(when);
};

export const gregorianShort = (lang: Locale, when: Date = new Date()): string => {
  const fmt = new Intl.DateTimeFormat(`${bcp47(lang)}-u-ca-gregory-nu-latn`, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
  return fmt.format(when);
};

/** A whole number with the language's grouping, in Western digits. */
export const count = (lang: Locale, n: number): string =>
  new Intl.NumberFormat(`${bcp47(lang)}-u-nu-latn`).format(n);

/** The `datetime` attribute value for a calendar day. */
export const isoDay = (when: Date): string => when.toISOString().slice(0, 10);
