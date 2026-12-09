/**
 * Build-time Crowdin client: how much of the app each language has translated.
 * Server-side only. It needs an API token passed in by the fetch script, so
 * never import it from client code.
 */
import { get, type ApiResult } from '@/lib/api/client';

const API_BASE = 'https://api.crowdin.com/api/v2';

export type LanguageProgress = {
  /** Crowdin's language id, which is also the path of its page there. */
  id: string;
  name: string;
  dir: 'ltr' | 'rtl';
  /** Whole percent of words translated. */
  share: number;
  wordsLeft: number;
};

type ProgressItem = {
  data: {
    languageId: string;
    translationProgress: number;
    words: { total: number; translated: number };
    language?: { name?: string; textDirection?: string };
  };
};

export const getLanguageProgress = async (
  projectId: string,
  token: string,
  opts?: { timeoutMs?: number },
): Promise<ApiResult<LanguageProgress[]>> => {
  const url = `${API_BASE}/projects/${projectId}/languages/progress?limit=500`;
  const res = await get<{ data: ProgressItem[] }>(url, {
    ...opts,
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) return res;
  if (!Array.isArray(res.data.data)) {
    return { ok: false, error: { kind: 'parse', message: 'unexpected progress shape' } };
  }
  const languages = res.data.data.map(({ data }) => ({
    id: data.languageId,
    name: data.language?.name ?? data.languageId,
    dir: data.language?.textDirection === 'rtl' ? ('rtl' as const) : ('ltr' as const),
    share: data.translationProgress,
    wordsLeft: Math.max(0, data.words.total - data.words.translated),
  }));
  return { ok: true, data: languages };
};
