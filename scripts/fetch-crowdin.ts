/**
 * Pulls how much of the app each language has translated from Crowdin at build
 * time and writes `src/data/crowdin-progress.json` for the languages list on
 * the open-source page. Not critical: without a token, or when Crowdin fails,
 * the previous file is kept, and with no previous file the list is empty and
 * the page shows the plain Crowdin link.
 *
 * CROWDIN_PROJECT_ID and CROWDIN_API_TOKEN are read from the build
 * environment and never reach the client.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { getLanguageProgress, type LanguageProgress } from '@/lib/api/crowdin';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = resolve(ROOT, 'src/data/crowdin-progress.json');

export type CrowdinProgress = {
  fetchedAt: string | null;
  languages: LanguageProgress[];
};

const EMPTY: CrowdinProgress = { fetchedAt: null, languages: [] };

const write = async (data: CrowdinProgress) => {
  await mkdir(dirname(OUT), { recursive: true });
  await writeFile(OUT, JSON.stringify(data, null, 2) + '\n', 'utf8');
};

const keepPrevious = async (why: string) => {
  let previous: CrowdinProgress | null = null;
  try {
    previous = JSON.parse(await readFile(OUT, 'utf8')) as CrowdinProgress;
  } catch {
    // no previous file
  }
  console.warn(`[fetch-crowdin] ${why}: ${previous ? 'keeping previous' : 'empty list'}`);
  await write(previous ?? EMPTY);
};

const main = async () => {
  const projectId = process.env.CROWDIN_PROJECT_ID;
  const token = process.env.CROWDIN_API_TOKEN;
  if (!projectId || !token) return keepPrevious('CROWDIN_PROJECT_ID or CROWDIN_API_TOKEN not set');

  const res = await getLanguageProgress(projectId, token, { timeoutMs: 8000 });
  if (!res.ok) return keepPrevious(`Crowdin failed (${res.error.kind})`);

  const languages = res.data.sort((a, b) => b.share - a.share || a.id.localeCompare(b.id));
  await write({ fetchedAt: new Date().toISOString(), languages });
  console.log(`[fetch-crowdin] ${languages.length} languages`);
};

await main();
