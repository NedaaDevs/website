import { appIdentity, appRef } from '../app';

export default {
  '@context': 'https://schema.org',
  '@graph': [
    appIdentity,
    {
      '@type': 'TechArticle',
      headline: 'تسهيلات الاستخدام في نِداء: قارئ الشاشة وحجم الخط والحركة',
      description:
        'كيف يعمل نِداء مع VoiceOver و TalkBack ومع الخط الكبير وإعدادَي تقليل الحركة وتقليل الشفافية، وما الذي لم يدعمه بعد.',
      url: 'https://nedaa.app/ar/docs/accessibility/',
      inLanguage: 'ar',
      dateModified: '2026-12-08',
      about: appRef,
    },
  ],
};
