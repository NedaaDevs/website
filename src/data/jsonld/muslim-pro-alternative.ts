import { appIdentity, appRef } from './app';

export default {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      headline: 'Nedaa vs Muslim Pro: a free, ad-free, open-source alternative',
      description:
        'A sourced, date-stamped comparison of Nedaa and Muslim Pro on ads, pricing, App Store privacy labels, and source transparency — with every claim citable.',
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
