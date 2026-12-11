import { appIdentity, appRef } from './app';

export default {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'TechArticle',
      headline: 'How to actually measure whether a Fajr alarm wakes you — a methodology',
      description:
        'A reproducible protocol for measuring whether prayer-time apps actually wake you up. Why most "alarm" features in Islamic apps are notifications. The technical difference between AlarmKit, critical notifications, and Android exact alarms.',
      about: [
        {
          '@type': 'Thing',
          name: 'Apple AlarmKit',
        },
        {
          '@type': 'Thing',
          name: 'Android AlarmManager',
        },
        {
          '@type': 'Thing',
          name: 'Fajr prayer alarm',
        },
        {
          '@type': 'Thing',
          name: 'Mobile OS notifications',
        },
        {
          '@type': 'Thing',
          name: 'iOS Critical Alerts',
        },
      ],
      mentions: appRef,
      proficiencyLevel: 'Expert',
    },
    appIdentity,
  ],
};
