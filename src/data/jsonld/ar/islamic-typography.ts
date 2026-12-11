import { appIdentity, appRef } from '../app';

export default {
  '@context': 'https://schema.org',
  '@graph': [
    appIdentity,
    {
      '@type': 'Article',
      headline: 'لماذا تعرض تطبيقات المصحف الصفحة صورة؟ الخط العربي على الشاشات الصغيرة',
      description:
        'لماذا تعرض تطبيقات المصحف صورة الصفحة ولا تكتبها بخط، وما الفرق بين الرسم العثماني والإملائي، وكيف يعمل البحث دون تشكيل، وما القرارات التي يتخذها كل تطبيق في عرض المصحف. كتبه فريق نِداء، وشيفرة التطبيق المصدرية منشورة.',
      about: [
        { '@type': 'Thing', name: 'الطباعة العربية' },
        { '@type': 'Thing', name: 'القرآن الكريم' },
        { '@type': 'Thing', name: 'مصحف المدينة' },
        { '@type': 'Thing', name: 'الرسم العثماني' },
        { '@type': 'Thing', name: 'البحث في نص القرآن' },
        { '@type': 'Thing', name: 'الطباعة على شاشة الجوال' },
      ],
      mentions: appRef,
    },
  ],
};
