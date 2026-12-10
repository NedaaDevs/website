import type { Locale } from '@/i18n/types';
import prayerTimes from './prayer-times';
import prayerAlarm from './prayer-alarm';
import athkar from './athkar';
import qadaTracker from './qada-tracker';
import comparison from './comparison-privacy-ads-openness';
import muslimProAlternative from './muslim-pro-alternative';
import alarmReliability from './alarm-reliability-methodology';
import athkarBenchmark from './athkar-dataset-benchmark';
import quranReader from './quran-reader';
import islamicTypography from './islamic-typography';
import buildingAQuranApp from './building-a-quran-app';
import accessibility from './accessibility';

// Structured data has to describe what the reader sees, so each block belongs
// to the language it was written in. A page with no block in its own language
// sends none.
export const jsonLdBySlug: Partial<Record<Locale, Record<string, unknown>>> = {
  en: {
    'prayer-times': prayerTimes,
    'prayer-alarm': prayerAlarm,
    athkar,
    'qada-tracker': qadaTracker,
    'comparison-privacy-ads-openness': comparison,
    'muslim-pro-alternative': muslimProAlternative,
    'alarm-reliability-methodology': alarmReliability,
    'athkar-dataset-benchmark': athkarBenchmark,
    'quran-reader': quranReader,
    'islamic-typography': islamicTypography,
    'building-a-quran-app': buildingAQuranApp,
    accessibility,
  },
};
