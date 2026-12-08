export default {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'MobileApplication',
      name: 'Nedaa',
      alternateName: 'نِداء',
      applicationCategory: 'LifestyleApplication',
      operatingSystem: 'iOS, Android',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      url: 'https://nedaa.app/',
      accessibilityFeature: ['alternativeText', 'displayTransformability/font-size'],
      accessibilitySummary:
        'Works with VoiceOver and TalkBack. Four text sizes inside the app. Follows the phone’s Reduce Motion and Reduce Transparency settings. Does not follow the phone’s text size, Increase Contrast or Bold Text.',
    },
    {
      '@type': 'TechArticle',
      headline: 'Accessibility in Nedaa: screen readers, text size and motion',
      inLanguage: 'en',
      url: 'https://nedaa.app/docs/accessibility/',
      dateModified: '2026-12-08',
      about: { '@type': 'MobileApplication', name: 'Nedaa' },
    },
  ],
};
