import { appIdentity, appRef } from '../app';

export default {
  '@context': 'https://schema.org',
  '@graph': [
    appIdentity,
    {
      '@type': 'TechArticle',
      headline: 'كم ذِكرًا من حصن المسلم في تطبيق الأذكار الذي تستخدمه؟ طريقة للعدّ',
      description:
        'طريقة يستطيع أي أحد تكرارها ليعرف كم ذِكرًا من كتاب حصن المسلم في أي تطبيق للأذكار. فيها أرقام نِداء من قاعدة بياناته المنشورة، 267 ذِكرًا في 132 بابًا، وطريقة إرسال أرقام التطبيقات الأخرى.',
      url: 'https://nedaa.app/ar/docs/athkar-dataset-benchmark/',
      inLanguage: 'ar',
      dateModified: '2026-05-10',
      mentions: appRef,
      proficiencyLevel: 'Expert',
    },
  ],
};
