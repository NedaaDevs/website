import { appIdentity, appRef } from './app';

export default {
  '@context': 'https://schema.org',
  '@graph': [
    {
      ...appIdentity,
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
      about: appRef,
    },
  ],
};
