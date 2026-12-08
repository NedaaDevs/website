import release from '@/data/release.json';
import { useTranslations } from '@/i18n/utils';

type HomeLocale = 'en' | 'ar';

const SITE = 'https://nedaa.dev';
const REPO = 'https://github.com/NedaaDevs/nedaa';
const NAMES = { en: 'Nedaa', ar: 'نِداء' } as const;

// The store URL without the region and query the iTunes lookup adds.
const appStore = `https://apps.apple.com/app/id${release.trackId}`;

const build = (lang: HomeLocale) => {
  const t = useTranslations(lang);
  const url = lang === 'en' ? `${SITE}/` : `${SITE}/ar/`;
  const other = lang === 'en' ? 'ar' : 'en';

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE}/#organization`,
        name: 'NedaaDevs',
        url: `${SITE}/`,
        logo: `${SITE}/logo.png`,
        email: 'support@nedaa.dev',
        sameAs: ['https://github.com/NedaaDevs'],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE}/#website`,
        url: `${SITE}/`,
        name: NAMES.en,
        alternateName: NAMES.ar,
        inLanguage: ['en', 'ar'],
        publisher: { '@id': `${SITE}/#organization` },
      },
      {
        '@type': 'MobileApplication',
        '@id': `${SITE}/#app`,
        name: NAMES[lang],
        alternateName: NAMES[other],
        description: t('site.description'),
        url,
        applicationCategory: 'LifestyleApplication',
        operatingSystem: 'iOS, Android',
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        license: 'https://www.gnu.org/licenses/gpl-3.0.html',
        publisher: { '@id': `${SITE}/#organization` },
        installUrl: [appStore, release.androidUrl, release.huaweiUrl],
        sameAs: [REPO, appStore, release.androidUrl, release.huaweiUrl],
        featureList: [
          t('home.alarm.text'),
          t('home.times.text'),
          t('home.quran.text'),
          t('home.athkar.text'),
          t('home.also.qibla.note'),
          t('home.also.qada.note'),
          t('home.also.umrah.note'),
          t('home.also.hijri.note'),
        ],
      },
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: t('site.title'),
        description: t('site.description'),
        inLanguage: lang,
        isPartOf: { '@id': `${SITE}/#website` },
        about: { '@id': `${SITE}/#app` },
      },
    ],
  };
};

export default { en: build('en'), ar: build('ar') } satisfies Record<HomeLocale, unknown>;
