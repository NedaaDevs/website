import { appIdentity, appRef } from './app';

export default {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      headline: 'How Islamic prayer-time apps differ on privacy, ads, and openness',
      description:
        'A category-level comparison of how Muslim prayer-time and athkar apps handle data collection, advertising, paywalls, and source transparency. Where Nedaa fits.',
      url: 'https://nedaa.app/docs/comparison-privacy-ads-openness',
      inLanguage: 'en',
      author: {
        '@type': 'Organization',
        name: 'NedaaDevs',
        url: 'https://github.com/NedaaDevs/nedaa',
      },
      publisher: {
        '@type': 'Organization',
        name: 'NedaaDevs',
        url: 'https://nedaa.app',
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://nedaa.app/docs/comparison-privacy-ads-openness',
      },
      about: [
        appRef,
        { '@type': 'Thing', name: 'Data privacy' },
        { '@type': 'Thing', name: 'Mobile advertising' },
        { '@type': 'Thing', name: 'App pricing models' },
        { '@type': 'Thing', name: 'Open source software' },
        { '@type': 'Thing', name: 'Islamic apps' },
      ],
    },
    {
      ...appIdentity,
    },
  ],
};
