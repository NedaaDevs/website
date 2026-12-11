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
      about: [
        { '@type': 'Thing', name: 'Apple AlarmKit' },
        { '@type': 'Thing', name: 'Android AlarmManager' },
        { '@type': 'Thing', name: 'منبّه صلاة الفجر' },
        { '@type': 'Thing', name: 'إشعارات أنظمة الجوال' },
        { '@type': 'Thing', name: 'التنبيهات الحرجة في iOS' },
      ],
      mentions: appRef,
      proficiencyLevel: 'Expert',
    },
  ],
};
