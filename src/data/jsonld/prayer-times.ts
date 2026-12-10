import { appIdentity, appRef } from './app';

export default 
{
  "@context": "https://schema.org",
  "@graph": [
    {
      ...appIdentity,
      "description": "Free, open-source, privacy-first prayer-times app supporting 23 named calculation methods exposed by the Aladhan API (Muslim World League, ISNA, Umm al-Qura, Karachi, Egyptian, Diyanet, JAKIM, Kemenag, and more) plus a Custom option, plus Hanafi/standard Asr schools. Works offline. Does not collect personal data.",
      "featureList": [
        "23 named prayer-time calculation methods",
        "Hanafi and standard Asr juristic schools",
        "High-latitude adjustment for northern locations",
        "Offline after first sync",
        "Hijri date and Gregorian↔Hijri converter",
        "iOS lock-screen and home-screen widgets",
        "Ramadan Suhoor/Iftar widgets",
        "Custom calculation method (user-defined Fajr/Isha angles)"
      ]
    },
    {
      "@type": "FAQPage",
      "about": appRef,
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Which calculation method should I pick?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You probably don't have to. The provider (currently Aladhan) selects a method appropriate to your country: Umm al-Qura in Saudi Arabia, ISNA in North America, JAKIM in Malaysia, Diyanet in Turkey, Karachi in South Asia, and so on. Nedaa surfaces that default to you. Only change it if the times don't match what your local mosque publishes. If you do override, pick the institution your mosque follows. Muslim World League is a reasonable neutral fallback when nothing else fits."
          }
        },
        {
          "@type": "Question",
          "name": "Does Nedaa work offline?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. On first run, Nedaa caches the rest of the year (current month through December) in a local SQLite database. The next year's data is fetched ahead of the rollover so you don't get a gap on January 1. After the initial sync, the app works offline."
          }
        },
        {
          "@type": "Question",
          "name": "How accurate are the prayer times?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Each calculation method applies the published angles defined by its institution, so accuracy depends on which method you're using and how precise your location is. We keep location precision low (city-level), which is enough for any of the methods above. If your local mosque differs by a fixed offset, Nedaa supports per-prayer minute adjustments. Bump Fajr by +2 or Maghrib by −1, whatever the calculation method. The provider exposes this adjustment range; Nedaa lets you set it per prayer."
          }
        },
        {
          "@type": "Question",
          "name": "What's the calculation provider?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Nedaa's prayer-time computation is provider-abstracted at the API layer. The current implementation is the <a href=\"https://aladhan.com\">Aladhan API</a>, an open prayer-time service. The 23 methods listed are the ones Aladhan exposes (<a href=\"https://aladhan.com/calculation-methods\">method reference</a>). The architecture supports adding other providers without app updates."
          }
        },
        {
          "@type": "Question",
          "name": "Does Nedaa show Hijri dates?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Hijri date display and a Gregorian↔Hijri converter are built in. The Hijri calendar is part of the same prayer-times surface."
          }
        },
        {
          "@type": "Question",
          "name": "Can I customise per-prayer notifications?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Pre-prayer warnings, Athan notifications, and Iqama reminders are configurable per-prayer, with custom Athan sounds. See the prayer-alarm page for the dedicated alarm details."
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
