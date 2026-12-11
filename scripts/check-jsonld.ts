import { readdir, readFile } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { appIdentity, ORG_ID } from '../src/data/jsonld/app';

// Fails the build when structured data drifts from the page, its other-language copy, or the shared app entry.

const DIST = 'dist';
const ARTICLES = new Set(['Article', 'TechArticle']);

type Node = Record<string, unknown>;
type Page = { path: string; lang: string; canonical: string; graph: Node[] };

const htmlFiles = async () =>
  (await readdir(DIST, { recursive: true }))
    .filter((f) => f === 'index.html' || f.endsWith(`${sep}index.html`))
    .map((f) => join(DIST, f));

const read = async (file: string): Promise<Page | undefined> => {
  const html = await readFile(file, 'utf8');
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (!blocks.length) return undefined;
  const path = `/${relative(DIST, file)
    .replaceAll(sep, '/')
    .replace(/index\.html$/, '')}`;
  return {
    path,
    lang: html.match(/<html lang="([^"]+)"/)?.[1] ?? '',
    canonical: html.match(/<link rel="canonical" href="([^"]+)"/)?.[1] ?? '',
    graph: blocks.flatMap(([, json]) => {
      const data = JSON.parse(json) as Node;
      return (data['@graph'] as Node[] | undefined) ?? [data];
    }),
  };
};

const errors: string[] = [];
const fail = (page: Page, message: string) => errors.push(`${page.path}: ${message}`);

const checkPage = (page: Page) => {
  const isDoc = page.path.includes('/docs/');
  for (const node of page.graph) {
    if (ARTICLES.has(node['@type'] as string)) {
      if (node.url !== page.canonical)
        fail(page, `article url ${node.url} is not the canonical ${page.canonical}`);
      if ((node.mainEntityOfPage as Node | undefined)?.['@id'] !== page.canonical)
        fail(page, 'mainEntityOfPage is not the canonical');
      if (node.inLanguage !== page.lang)
        fail(page, `article inLanguage ${node.inLanguage} is not the page's ${page.lang}`);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(String(node.dateModified)))
        fail(page, 'article has no dateModified');
      for (const key of ['author', 'publisher'])
        if ((node[key] as Node | undefined)?.['@id'] !== ORG_ID)
          fail(page, `article ${key} is not the organization`);
      if (!page.graph.some((n) => n['@id'] === ORG_ID))
        fail(page, 'article cites the organization but the page does not describe it');
    }
    if (node['@type'] === 'FAQPage' && node.inLanguage !== page.lang)
      fail(page, `FAQ inLanguage ${node.inLanguage} is not the page's ${page.lang}`);
    if (node['@id'] === appIdentity['@id'] && isDoc && !isDeepStrictEqual(node, appIdentity))
      fail(page, 'the app entry differs from appIdentity; describe the app on the home page only');
  }
};

// Same node types and the same fields on each, whatever the language.
const shape = (page: Page) =>
  page.graph.map((n) => `${n['@type']}{${Object.keys(n).sort().join(',')}}`).sort();

const checkTwins = (pages: Map<string, Page>) => {
  for (const [path, page] of pages) {
    if (!path.startsWith('/docs/')) continue;
    const twin = pages.get(`/ar${path}`);
    if (!twin) continue;
    if (!isDeepStrictEqual(shape(page), shape(twin)))
      fail(
        page,
        `structured data differs from /ar${path}:\n    en ${shape(page).join(' ')}\n    ar ${shape(twin).join(' ')}`,
      );
  }
};

const pages = new Map(
  (await Promise.all((await htmlFiles()).map(read)))
    .filter((p): p is Page => p !== undefined)
    .map((p) => [p.path, p]),
);
pages.forEach(checkPage);
checkTwins(pages);

if (errors.length) {
  console.error(
    `Structured data drifted on ${errors.length} check(s):\n${errors.map((e) => `  ${e}`).join('\n')}`,
  );
  process.exit(1);
}
console.log(`Structured data checked on ${pages.size} pages.`);
