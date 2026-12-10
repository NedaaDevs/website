import { appIdentity, appRef } from './app';

export default {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      headline: 'Why digital Quran apps look the way they do — a guide to Islamic typography on small screens',
      description:
        'Why Quran apps render page images instead of text, the Uthmani/Imlaei rasm question, hybrid glyph-bounds rendering, diacritic-insensitive search, and Arabic/Latin typeface pairing — written from inside an open-source Quran reader.',
      url: 'https://nedaa.app/docs/islamic-typography',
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
        '@id': 'https://nedaa.app/docs/islamic-typography',
      },
      about: [
        { '@type': 'Thing', name: 'Arabic typography' },
        { '@type': 'Thing', name: 'Quran' },
        { '@type': 'Thing', name: 'Madinah Mushaf' },
        { '@type': 'Thing', name: 'Uthmani script' },
        { '@type': 'Thing', name: 'Full-text search' },
        { '@type': 'Thing', name: 'Mobile typography' },
      ],
      mentions: appRef,
    },
    {
      ...appIdentity,
    },
  ],
};
