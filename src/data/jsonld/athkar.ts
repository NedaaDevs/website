import { appIdentity, appRef } from './app';

export default 
{
  "@context": "https://schema.org",
  "@graph": [
    {
      ...appIdentity,
      "description": "Free, open-source, privacy-first Islamic-companion app with morning and evening athkar from the Hisn al-Muslim dataset, reciter audio (more voices being added), focus-mode reader, custom user-added athkar, and gentle habit tracking. Works offline.",
      "featureList": [
        "Morning, evening, and occasion-based athkar (Hisn al-Muslim dataset)",
        "Reciter audio downloadable for offline use; more reciter voices being added",
        "Native media controls (lock screen, Bluetooth/AirPods)",
        "Focus mode full-screen reader",
        "Custom user-added athkar",
        "Gentle streak-based habit tracking with pause/resume",
        "Optional reminders anchored to Fajr and Maghrib"
      ]
    },
    {
      "@type": "FAQPage",
      "about": appRef,
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What dataset does Nedaa use for the athkar text?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The Hisn al-Muslim compilation by Sa'id ibn Ali ibn Wahaf al-Qahtani, the reference most Muslims use for morning, evening, and occasion-based supplications. The text is bundled in the app and works without internet."
          }
        },
        {
          "@type": "Question",
          "name": "Can I listen to the athkar instead of reading them?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Each entry has audio recitation. One reciter ships today, with more being added. Audio plays through native iOS/Android media controls (lock screen, AirPods, Bluetooth) and works offline once downloaded."
          }
        },
        {
          "@type": "Question",
          "name": "Can I add my own athkar?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. The custom athkar feature lets you add any supplication, verse, or remembrance that isn't in Hisn al-Muslim. Custom athkar appear alongside the built-in ones and live locally on your device."
          }
        },
        {
          "@type": "Question",
          "name": "Does the streak system gamify worship?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Streaks support a habit and nothing more: current streak, longest streak, and pause/resume so illness, travel, or post-natal recovery do not break it. There are no badges, leaderboards, or \"level up\" framing."
          }
        },
        {
          "@type": "Question",
          "name": "Does Athkar work offline?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. The text is bundled. Audio works offline once you've downloaded the reciter you want."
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
            "text": "Yes. Free, no ads, no paywalls, no subscriptions, no premium tier."
          }
        }
      ]
    }
  ]
}
;
