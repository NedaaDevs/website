import { appIdentity, appRef } from '../app';

export default {
  '@context': 'https://schema.org',
  '@graph': [
    appIdentity,
    {
      '@type': 'Article',
      headline: 'كيف تختلف تطبيقات الصلاة والأذكار في الخصوصية والإعلانات والشفافية',
      description:
        'كيف تتعامل تطبيقات الصلاة والأذكار مع جمع البيانات والإعلانات والاشتراكات وإعلان المصادر، وما موقف نِداء من ذلك.',
      url: 'https://nedaa.app/ar/docs/comparison-privacy-ads-openness/',
      inLanguage: 'ar',
      dateModified: '2026-08-25',
      about: appRef,
    },
  ],
};
