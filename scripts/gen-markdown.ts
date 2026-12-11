import { NodeHtmlMarkdown } from 'node-html-markdown';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';

const DIST = 'dist';
// Routes with no agent-readable prose / not real pages.
const SKIP_DIRS = new Set(['_astro', 'og', 'og-render', 'fonts']);

const walkHtml = async (dir: string): Promise<string[]> => {
  const entries = await readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((e) => {
      const p = join(dir, e.name);
      if (e.isDirectory()) return SKIP_DIRS.has(e.name) ? [] : walkHtml(p);
      return e.name.endsWith('.html') && e.name !== '404.html' ? [p] : [];
    }),
  );
  return nested.flat();
};

/** Inner HTML of the single <main> element, or null if the page has none. */
const mainOf = (html: string): string | null => html.match(/<main[^>]*>([\s\S]*)<\/main>/i)?.[1] ?? null;

const first = (html: string, pattern: RegExp): string => html.match(pattern)?.[1].trim() ?? '';

const decode = (text: string): string =>
  text
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');

type Head = { title: string; description: string; url: string; lang: string; alternates: [string, string][] };

const headOf = (html: string): Head => {
  const lang = first(html, /<html[^>]*\slang="([^"]+)"/i);
  const alternates = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)]
    .map((m): [string, string] => [m[1], m[2]])
    .filter(([code]) => code !== 'x-default' && code !== lang);
  return {
    title: decode(first(html, /<title>([\s\S]*?)<\/title>/i)),
    description: decode(first(html, /<meta name="description" content="([^"]*)"/i)),
    url: first(html, /<link rel="canonical" href="([^"]+)"/i),
    lang,
    alternates,
  };
};

const frontmatter = (head: Head): string =>
  [
    '---',
    `title: ${JSON.stringify(head.title)}`,
    head.description && `description: ${JSON.stringify(head.description)}`,
    head.url && `url: ${head.url}`,
    head.lang && `lang: ${head.lang}`,
    ...head.alternates.map(([code, href]) => `alternate_${code}: ${href}`),
    '---',
  ]
    .filter(Boolean)
    .join('\n');

// A screenshot ships once per theme; the twin keeps the light one.
const DARK_SHOT = /<picture>(?:(?!<\/picture>)[\s\S])*data-shot="dark"[\s\S]*?<\/picture>/g;
const BACK_LINK = /<a class="[^"]*site-back[^"]*"[^>]*>[\s\S]*?<\/a>/g;

const prepare = (main: string, origin: string): string =>
  main
    .replace(DARK_SHOT, '')
    .replace(BACK_LINK, '')
    .replace(/<h1([^>]*)>([\s\S]*?)<\/h1>/g, (_, attrs, inner) => `<h1${attrs}>${inner.replace(/<br[^>]*>/g, ' ')}</h1>`)
    .replace(/\s(href|src)="\/(?!\/)/g, ` $1="${origin}/`);

const tidy = (md: string): string =>
  md
    .replace(/\[\s+([^\]]+?)\s+\]\(/g, '[$1](')
    .replace(/\)\[/g, ') · [')
    .replace(/^(\* .*)\n(?=\[)/gm, '$1\n\n')
    .replace(/^(\* (?!#)[^\n]*?) {2}\n(?=\S)/gm, '$1: ')
    .replace(/[ \t]+$/gm, '')
    .replace(/^# {2,}/gm, '# ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

// The home pages lead with a slogan. Agents get a plain-words heading and a
// "Why Nedaa" summary instead, and the slogan follows as the first line.
const AGENT_INTROS: Record<string, string> = { 'index.html': 'en', 'ar/index.html': 'ar' };

const withIntro = async (file: string, body: string): Promise<string> => {
  const lang = AGENT_INTROS[relative(DIST, file).replaceAll(sep, '/')];
  if (!lang) return body;
  const intro = (await readFile(`src/data/agent/home.${lang}.md`, 'utf8')).trim();
  const [heading, ...rest] = intro.split('\n');
  return body.replace(/^# (.+)$/m, (_, slogan: string) => `${heading}\n\n${slogan}\n\n${rest.join('\n').trim()}`);
};

const files = await walkHtml(DIST);
let count = 0;
for (const file of files) {
  const html = await readFile(file, 'utf8');
  const main = mainOf(html);
  if (!main) continue; // e.g. utility pages without article content
  const head = headOf(html);
  const origin = head.url ? new URL(head.url).origin : '';
  const body = await withIntro(file, tidy(NodeHtmlMarkdown.translate(prepare(main, origin))));
  const heading = /^# /m.test(body) ? '' : `# ${head.title}\n\n`;
  const out = file.replace(/\.html$/, '.md');
  await writeFile(out, `${frontmatter(head)}\n\n${heading}${body}\n`, 'utf8');
  count += 1;
  console.log(`md: ${relative(DIST, out)}`);
}
console.log(`Generated ${count} markdown twin(s).`);
