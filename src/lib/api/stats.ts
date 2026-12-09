import { get, type ApiResult } from "@/lib/api/client";

/**
 * The public counters file the API writes hourly: plays per recitation,
 * downloads per mushaf edition, and the catalogue size. Aggregate counts only.
 */

type CounterWindows = {
  day: number;
  week: number;
  month: number;
  year: number;
  all: number;
};

export type StatsSnapshot = {
  schemaVersion: 2;
  generatedAt: string;
  countingSince: string | null;
  catalog: { reciters: number; recitations: number; audioGB: number };
  recitations: {
    recitationId: string;
    nameEn: string;
    nameAr: string;
    style: string;
    granularity: "ayah" | "surah";
    plays: CounterWindows;
  }[];
  editionDownloads: { version: string; downloads: CounterWindows }[];
};

const URL = "https://worker.nedaadev.workers.dev/stats.json";

// The file is rewritten in place and an older shape carried other fields under
// the same URL, so the version is checked before anything is read from it.
const isSnapshot = (data: unknown): data is StatsSnapshot => {
  const d = data as Partial<StatsSnapshot> | null;
  return (
    d?.schemaVersion === 2 &&
    typeof d.generatedAt === "string" &&
    typeof d.catalog?.recitations === "number" &&
    Array.isArray(d.recitations) &&
    d.recitations.every((r) => typeof r?.plays?.all === "number") &&
    Array.isArray(d.editionDownloads) &&
    d.editionDownloads.every((e) => typeof e?.downloads?.all === "number")
  );
};

export const getStatsSnapshot = async (opts?: {
  timeoutMs?: number;
  url?: string;
}): Promise<ApiResult<StatsSnapshot>> => {
  const res = await get<unknown>(opts?.url ?? URL, {
    timeoutMs: opts?.timeoutMs,
  });
  if (!res.ok) return res;
  if (!isSnapshot(res.data)) {
    return {
      ok: false,
      error: { kind: "parse", message: "not a version 2 snapshot" },
    };
  }
  return { ok: true, data: res.data };
};
