import { appIdentity, appRef } from './app';

export default {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'TechArticle',
      headline: 'How to actually measure whether a Fajr alarm wakes you — a methodology',
      description:
        'A reproducible protocol for measuring whether prayer-time apps actually wake you up. Why most "alarm" features in Islamic apps are notifications. The technical difference between AlarmKit, critical notifications, and Android exact alarms.',
      url: 'https://nedaa.app/docs/alarm-reliability-methodology',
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
        '@id': 'https://nedaa.app/docs/alarm-reliability-methodology',
      },
      about: [
        { '@type': 'Thing', name: 'Apple AlarmKit' },
        { '@type': 'Thing', name: 'Android AlarmManager' },
        { '@type': 'Thing', name: 'Fajr prayer alarm' },
        { '@type': 'Thing', name: 'Mobile OS notifications' },
        { '@type': 'Thing', name: 'iOS Critical Alerts' },
      ],
      mentions: appRef,
      proficiencyLevel: 'Expert',
    },
    {
      ...appIdentity,
      featureList: [
        'Real OS-level Fajr alarm (Apple AlarmKit on iOS 26+)',
        'Native Android foreground alarm with AlarmManager + USE_EXACT_ALARM',
        'Boot-completion re-registration on Android',
        'Wake-up challenges (tap, math) to prevent half-asleep dismissal',
        'Full-screen lock-screen takeover',
        'Bypasses silent mode and Do Not Disturb',
      ],
    },
  ],
};
