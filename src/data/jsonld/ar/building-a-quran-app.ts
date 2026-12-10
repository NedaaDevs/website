export default {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'TechArticle',
      headline: 'تريد أن تبني تطبيق مصحف؟ ابدأ بالصور لا بالخطوط',
      description:
        'أكثر تطبيقات المصحف الجادّة تعرض الصفحة صورة ولا تكتبها بخط، ولا يخبرك أحد بذلك قبل أن تبدأ. نشرح ما أخطأنا فيه في أول محاولة، والأجزاء الثلاثة التي يتكوّن منها تطبيق المصحف، والأداة المنشورة التي تصنع صور الصفحات.',
      url: 'https://nedaa.app/ar/docs/building-a-quran-app/',
      inLanguage: 'ar',
      dateModified: '2026-12-09',
      mentions: [
        { '@type': 'SoftwareSourceCode', name: 'quran-image-generator', codeRepository: 'https://github.com/NedaaDevs/quran-image-generator' },
        { '@type': 'SoftwareSourceCode', name: 'quran.com-images', codeRepository: 'https://github.com/quran/quran.com-images' },
      ],
      proficiencyLevel: 'Beginner',
    },
  ],
};
