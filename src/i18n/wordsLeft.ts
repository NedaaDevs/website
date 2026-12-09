import type { Locale } from '@/i18n/types';

type Forms = Partial<Record<Intl.LDMLPluralRule, string>> & { other: string };

// A whole sentence for each plural form the language has. Arabic needs five
// besides zero; a count dropped into one fixed sentence reads wrong.
const FORMS: Record<Locale, Forms> = {
  en: { one: '{n} word left', other: '{n} words left' },
  ar: {
    one: 'بقيت كلمة واحدة',
    two: 'بقيت كلمتان',
    few: 'بقيت {n} كلمات',
    many: 'بقيت {n} كلمةً',
    other: 'بقيت {n} كلمة',
  },
  ms: { other: '{n} perkataan lagi' },
  ur: { one: '{n} لفظ باقی ہے', other: '{n} الفاظ باقی ہیں' },
};

/** "38 words left" in the page's language, with Western digits. Not for zero. */
export const wordsLeft = (lang: Locale, n: number): string => {
  const forms = FORMS[lang];
  const form = forms[new Intl.PluralRules(lang).select(n)] ?? forms.other;
  return form.replace('{n}', n.toLocaleString('en-US'));
};
