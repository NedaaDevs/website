import { appIdentity, appRef } from './app';

export default {
  '@context': 'https://schema.org',
  '@graph': [
    appIdentity,
    {
      '@type': 'TechArticle',
      headline: 'Accessibility in Nedaa: screen readers, text size and motion',
      description:
        'How Nedaa works with VoiceOver and TalkBack, larger text, Reduce Motion and Reduce Transparency, and what it does not do yet.',
      about: appRef,
    },
  ],
};
