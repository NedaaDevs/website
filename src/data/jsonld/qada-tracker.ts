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
            "text": "No. It is for missed Ramadan fasts only. The classical position across the four madhahib is that menstruating women make up missed fasts but not missed prayers, and Nedaa's tracker is scoped to that case. If you need to make up missed prayers, that is a separate jurisprudential question handled outside the app."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need to fast my qada days in a row?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. The classical position is that qada days do not need to be consecutive. You can spread them across the year between Ramadans."
          }
        },
        {
          "@type": "Question",
          "name": "When is the deadline to make up missed fasts?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "For the majority of scholars, before the next Ramadan begins; the Hanafi madhhab sets no deadline. If a Ramadan passes and you still owe fasts from a previous Ramadan without a valid excuse, scholars discuss whether fidya (feeding a poor person per missed day) becomes due in addition to the fast. Nedaa stays neutral on these scholarly questions and helps you get the fasts done in time."
          }
        },
        {
          "@type": "Question",
          "name": "Does Nedaa track kaffara (expiation) for deliberately broken fasts?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Kaffara is a separate, heavier expiation (typically sixty consecutive days of fasting or feeding sixty poor people, per scholarly opinion). Nedaa does not currently handle it. The qada tracker only counts makeup days."
          }
        },
        {
          "@type": "Question",
          "name": "Can I use the tracker for voluntary fasts I missed?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The tracker is designed for obligatory Ramadan fasts. You could repurpose it for voluntary fast goals, but the Ramadan-anchored reminder is built around the obligatory deadline."
          }
        },
        {
          "@type": "Question",
          "name": "Does Nedaa sell my data?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Nedaa does not collect personal data and therefore has nothing to sell. There are no advertising or third-party tracking SDKs in the app. There is no crash or analytics SDK in the app. Diagnostic logs are written locally, stay on your device, and reach us only if you choose to share them. The full source is open for audit."
          }
        },
        {
          "@type": "Question",
          "name": "Is Nedaa free?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Free, no ads, no paywalls, no subscriptions, no premium tier. Open source on GitHub at NedaaDevs/nedaa."
          }
        }
      ]
    }
  ]
}
;
