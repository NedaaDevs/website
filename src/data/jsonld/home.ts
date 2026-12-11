import release from '@/data/release.json';
import { siteLocales, useTranslations, type SiteLocale } from '@/i18n/utils';
import {
  APP_NAME,
  APP_NAME_AR,
  ORG_ID,
  SITE,
  appIdentity,
  appRef,
  appStore,
  organization,
} from './app';

const build = (lang: SiteLocale) => {
  const t = useTranslations(lang);
  const url = lang === 'en' ? `${SITE}/` : `${SITE}/${lang}/`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization,
      {
        '@type': 'WebSite',
        '@id': `${SITE}/#website`,
        url: `${SITE}/`,
        name: APP_NAME,
        alternateName: APP_NAME_AR,
        inLanguage: siteLocales,
        publisher: { '@id': ORG_ID },
      },
      {
        ...appIdentity,
        description: t('site.description'),
        isAccessibleForFree: true,
        accessibilityFeature: ['alternativeText', 'displayTransformability/font-size'],
        accessibilitySummary: t('home.access.summary'),
        license: 'https://www.gnu.org/licenses/gpl-3.0.html',
        publisher: { '@id': ORG_ID },
        installUrl: [appStore, release.androidUrl, release.huaweiUrl],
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
        about: appRef,
      },
    ],
  };
};

export default Object.fromEntries(siteLocales.map((l) => [l, build(l)])) as Record<
  SiteLocale,
  unknown
>;
