import { appIdentity, appRef } from './app';

export default 
{
  "@context": "https://schema.org",
  "@graph": [
    {
      ...appIdentity,
      "description": "Free, open-source, privacy-first prayer-times and Islamic-companion app for iOS and Android. Does not collect personal data. Includes a Qada tracker for missed Ramadan fasts."
    },
    {
      "@type": "FAQPage",
      "about": appRef,
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Does Nedaa's qada tracker handle missed prayers?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. It is for missed Ramadan fasts only. The classical position across the four madhahib is that menstruating women make up missed fasts but not missed prayers."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need to fast my qada days in a row?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. The classical position is that qada days do not need to be consecutive."
          }
        },
        {
          "@type": "Question",
          "name": "When is the deadline to make up missed fasts?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Before the start of the next Ramadan."
          }
        },
        {
          "@type": "Question",
          "name": "Does Nedaa track kaffara (expiation) for deliberately broken fasts?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Kaffara is a separate, heavier expiation and Nedaa only handles the qada (makeup-day) side."
          }
        },
        {
          "@type": "Question",
          "name": "Does Nedaa sell my data?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Nedaa does not collect personal data and has nothing to sell. No advertising or tracking SDKs. There is no crash or analytics SDK; diagnostic logs stay on-device unless you share them. The source is open for audit."
          }
        },
        {
          "@type": "Question",
          "name": "Is Nedaa free?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Free, no ads, no paywalls, no subscriptions, no premium tier. Open source on GitHub."
          }
        }
      ]
    }
  ]
}
;
