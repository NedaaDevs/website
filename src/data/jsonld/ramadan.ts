import { appIdentity, appRef } from './app';

export default {
  '@context': 'https://schema.org',
  '@graph': [
    appIdentity,
    {
      '@type': 'FAQPage',
      about: appRef,
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Is Nedaa free in Ramadan?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Nedaa is free all year, with no ads, no paid tier and no subscription. Nothing unlocks in Ramadan because nothing is locked.',
          },
        },
        {
          '@type': 'Question',
          name: 'Does Nedaa show Imsak?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Imsak appears with the other times of the day, and in Ramadan the Today screen shows it overnight. The Imsak reminder is off until you turn it on.',
          },
        },
        {
          '@type': 'Question',
          name: 'Is there a suhoor and iftar widget?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes, on iPhone (iOS 17 and later) and on Android. It shows the day of Ramadan, the time suhoor ends, the iftar time and a countdown.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can Nedaa wake me for Fajr after suhoor?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. The Fajr alarm is a system alarm, so it rings through Do Not Disturb. On iPhone it needs iOS 26.1 or later.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can I track the fasts I miss?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. The Qada tracker counts missed Ramadan fasts and reminds you to make them up before the next Ramadan.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can I plan a khatmah for Ramadan?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Set a Khatmah goal, such as finishing the Quran once in Ramadan, and Nedaa reminds you of your daily portion until you finish.',
          },
        },
        {
          '@type': 'Question',
          name: 'Does Nedaa need an account or collect my data?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No. There is no account, and Nedaa does not collect personal data. There are no advertising or tracking SDKs in the app, and the source code is public.',
          },
        },
      ],
    },
  ],
};
