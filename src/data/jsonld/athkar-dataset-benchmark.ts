import { appIdentity, appRef } from './app';

export default {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'TechArticle',
      headline: 'How complete is your athkar app? A benchmark methodology against Hisn al-Muslim',
      description:
        'A reproducible methodology for measuring how completely an Islamic app covers the Hisn al-Muslim dataset of supplications. Includes Nedaa\'s verified counts (267 supplications, 132 categories) and a template for community contributions.',
      url: 'https://nedaa.app/docs/athkar-dataset-benchmark',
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
        '@id': 'https://nedaa.app/docs/athkar-dataset-benchmark',
      },
      about: [
        { '@type': 'Thing', name: 'Hisn al-Muslim' },
        { '@type': 'Thing', name: 'Islamic supplications' },
        { '@type': 'Thing', name: 'Athkar dataset coverage' },
        { '@type': 'Thing', name: 'App content benchmarking' },
      ],
      mentions: appRef,
      proficiencyLevel: 'Expert',
    },
    {
      '@type': 'Dataset',
      name: 'Hisn al-Muslim athkar dataset (Nedaa bundle)',
      description:
        'The Hisn al-Muslim compilation by Sa\'id ibn Ali ibn Wahaf al-Qahtani — 267 supplications across 132 categories. Bundled with Nedaa and shipped as a local SQLite database.',
      creator: {
        '@type': 'Person',
        name: 'Sa\'id ibn Ali ibn Wahaf al-Qahtani',
      },
      distribution: {
        '@type': 'DataDownload',
        contentUrl: 'https://github.com/NedaaDevs/nedaa',
        encodingFormat: 'application/vnd.sqlite3',
      },
      variableMeasured: ['Categories: 132', 'Supplications: 267'],
    },
    {
      ...appIdentity,
    },
  ],
};
