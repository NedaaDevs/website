import { appIdentity, appRef } from '../app';

export default {
  '@context': 'https://schema.org',
  '@graph': [
    appIdentity,
    {
      '@type': 'Article',
      headline: 'نِداء و Muslim Pro: مقارنة في الإعلانات والسعر والخصوصية',
      description:
        'مقارنة بين نِداء و Muslim Pro في الإعلانات والسعر وما يعلنه كل تطبيق عن الخصوصية في App Store، مع مصدر كل معلومة وتاريخها. نِداء مجاني وبلا إعلانات وشيفرته المصدرية منشورة.',
      url: 'https://nedaa.app/ar/docs/muslim-pro-alternative/',
      inLanguage: 'ar',
      dateModified: '2026-08-25',
      about: appRef,
    },
  ],
};
