/**
 * Pulls the public counters file at build time and writes
 * `src/data/stats.json` for the counters section on the privacy page. Not
 * critical: when the read fails or the file has a shape this build does not
 * know, the previous file is kept, and with no previous file the snapshot is
 * null and the section does not render.
 *
 * Only what the page prints is kept: lifetime totals, names, dates. STATS_URL
 * overrides the source for a local check.
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { getStatsSnapshot } from "@/lib/api/stats";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = resolve(ROOT, "src/data/stats.json");

export type PublishedStats = {
  fetchedAt: string | null;
  snapshot: {
    generatedAt: string;
    countingSince: string | null;
    catalog: { reciters: number; recitations: number; audioGB: number };
    recitations: {
      nameEn: string;
      nameAr: string;
      style: string;
      granularity: "ayah" | "surah";
      plays: number;
    }[];
    editions: { version: string; downloads: number }[];
  } | null;
};

const EMPTY: PublishedStats = { fetchedAt: null, snapshot: null };

const write = async (data: PublishedStats) => {
  await mkdir(dirname(OUT), { recursive: true });
  await writeFile(OUT, JSON.stringify(data, null, 2) + "\n", "utf8");
};

const keepPrevious = async (why: string) => {
  let previous: PublishedStats | null = null;
  try {
    previous = JSON.parse(await readFile(OUT, "utf8")) as PublishedStats;
  } catch {
    // no previous file
  }
  console.warn(
    `[fetch-stats] ${why}: ${previous?.snapshot ? "keeping previous" : "no snapshot"}`,
  );
  await write(previous ?? EMPTY);
};

const main = async () => {
  const res = await getStatsSnapshot({
    timeoutMs: 6000,
    url: process.env.STATS_URL,
  });
  if (!res.ok)
    return keepPrevious(
      `read failed (${res.error.kind}: ${res.error.message})`,
    );

  const s = res.data;
  await write({
    fetchedAt: new Date().toISOString(),
    snapshot: {
      generatedAt: s.generatedAt,
      countingSince: s.countingSince,
      catalog: s.catalog,
      recitations: s.recitations.map((r) => ({
        nameEn: r.nameEn,
        nameAr: r.nameAr,
        style: r.style,
        granularity: r.granularity,
        plays: r.plays.all,
      })),
      editions: s.editionDownloads.map((e) => ({
        version: e.version,
        downloads: e.downloads.all,
      })),
    },
  });
  console.log(
    `[fetch-stats] ${s.recitations.length} recitations · ${s.editionDownloads.length} editions · ${s.generatedAt}`,
  );
};

await main();
