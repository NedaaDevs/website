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
      about: [
        { '@type': 'Thing', name: 'حصن المسلم' },
        { '@type': 'Thing', name: 'الأذكار والأدعية' },
        { '@type': 'Thing', name: 'نسبة أذكار حصن المسلم في التطبيقات' },
        { '@type': 'Thing', name: 'مقارنة محتوى تطبيقات الأذكار' },
      ],
      mentions: appRef,
      proficiencyLevel: 'Expert',
    },
    {
      '@type': 'Dataset',
      name: 'أذكار حصن المسلم كما في نِداء',
      description:
        'كتاب حصن المسلم للشيخ سعيد بن علي بن وهف القحطاني: 267 ذِكرًا في 132 بابًا، مضمّنة في نِداء في قاعدة بيانات SQLite على الجهاز.',
      creator: { '@type': 'Person', name: 'سعيد بن علي بن وهف القحطاني' },
      distribution: {
        '@type': 'DataDownload',
        contentUrl: 'https://github.com/NedaaDevs/nedaa',
        encodingFormat: 'application/vnd.sqlite3',
      },
      variableMeasured: ['عدد الأبواب: 132', 'عدد الأذكار: 267'],
    },
  ],
};
