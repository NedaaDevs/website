// Character limits per locale under which three lines fit at page-title size.
const LIMIT: Record<string, number> = { en: 100, ms: 100, ar: 80, ur: 80 };

export type OgFit = 'l' | 'm';

export const ogFit = (locale: string, title: string, subtitle?: string): OgFit => {
  const length = `${title} ${subtitle ?? ''}`.trim().length;
  return length > (LIMIT[locale] ?? LIMIT.en) ? 'm' : 'l';
};

// A short word never ends a line: "أو", "في", "a", "to" stay with the next one.
const LONGER = new Set(['على', 'إلى', 'اور', 'میں']);

export const ogGlue = (text: string): string =>
  text
    .split(' ')
    .map((word, i, all) =>
      i < all.length - 1 && ([...word].length <= 2 || LONGER.has(word)) ? `${word}\u00a0` : `${word} `)
    .join('')
    .trimEnd();
