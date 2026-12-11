import { appIdentity, appRef } from './app';

export default {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      headline: 'How Islamic prayer-time apps differ on privacy, ads, and openness',
      description:
        'A category-level comparison of how Muslim prayer-time and athkar apps handle data collection, advertising, paywalls, and source transparency. Where Nedaa fits.',
      about: [
        appRef,
        {
          '@type': 'Thing',
          name: 'Data privacy',
        },
        {
          '@type': 'Thing',
          name: 'Mobile advertising',
        },
        {
          '@type': 'Thing',
          name: 'App pricing models',
        },
        {
          '@type': 'Thing',
          name: 'Open source software',
        },
        {
          '@type': 'Thing',
          name: 'Islamic apps',
        },
      ],
    },
    appIdentity,
  ],
};
