import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const DOCS = './src/content/docs';

const field = (text: string, name: string) => text.match(new RegExp(`^${name}:\\s*(.+)$`, 'm'))?.[1].trim();

// The sitemap runs outside Astro's content layer, so it reads each published
// doc's `last_updated` straight from the front matter.
export const docDates = (): Map<string, string> => {
  const dates = new Map<string, string>();
  for (const locale of readdirSync(DOCS)) {
    for (const file of readdirSync(join(DOCS, locale)).filter((f) => f.endsWith('.md'))) {
      const text = readFileSync(join(DOCS, locale, file), 'utf8');
      const date = field(text, 'last_updated');
      if (field(text, 'published') !== 'true' || !date) continue;
      const prefix = locale === 'en' ? '' : `/${locale}`;
      dates.set(`${prefix}/docs/${file.replace(/\.md$/, '')}/`, new Date(date).toISOString());
    }
  }
  return dates;
};
