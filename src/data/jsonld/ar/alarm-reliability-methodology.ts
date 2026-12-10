import { appIdentity, appRef } from '../app';

export default {
  '@context': 'https://schema.org',
  '@graph': [
    appIdentity,
    {
      '@type': 'TechArticle',
      headline: 'هل يوقظك منبّه الفجر فعلًا؟ طريقة لقياس ذلك',
      description:
        'طريقة يستطيع أي أحد تكرارها ليعرف هل يوقظه منبّه الفجر في تطبيق الصلاة. نشرح الفرق بين المنبّه الحقيقي والإشعار، وخطوات الاختبار في 30 يومًا، وكيف يعمل منبّه نِداء على آيفون وأندرويد.',
      url: 'https://nedaa.app/ar/docs/alarm-reliability-methodology/',
      inLanguage: 'ar',
      dateModified: '2026-05-10',
      mentions: appRef,
      proficiencyLevel: 'Expert',
    },
  ],
};
