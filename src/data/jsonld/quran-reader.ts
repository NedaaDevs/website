import { appIdentity, appRef } from './app';

export default 
{
  "@context": "https://schema.org",
  "@graph": [
    {
      ...appIdentity,
      "description": "Free, open-source, privacy-first Quran reader with three Madinah Mushaf editions from the King Fahd Glorious Qur'an Printing Complex, a reflowable text mode needing no edition download, verse and word-level read-along recitation, bookmarks, highlights, similar-verse (mutashabihat) tools, and a tajweed reference. No ads, no accounts, no subscriptions. Works offline once downloaded.",
      "featureList": [
        "Three Madinah Mushaf editions — 1405 (QCF v1), 1420 (QCF v2), 1439 (QCF v4 with tajweed colour)",
        "Standard 604-page Madinah layout, matching the printed mushaf",
        "Text mode rendering the Tanzil Uthmani text with no edition download required",
        "Adjustable reading size (20–48pt) by stepper or pinch in text mode",
        "Read-along recitation highlighting the whole verse or the individual word",
        "Reciters in Murattal, Mujawwad, and Tajweed styles",
        "Per-surah audio download in the reader for offline listening",
        "Separate Listen surface with sleep timer, continue / repeat / stop at end of surah, and whole-reciter download",
        "Listen surface with native media controls (lock screen, Bluetooth/AirPods) and background playback; reader playback stops when the reader is left",
        "Four nameable coloured bookmark ribbons",
        "Seven highlight colours with user-renamed labels shared across the whole Quran",
        "Similar-verse (mutashabihat) comparison with user-written memory aids",
        "Built-in reference guide for tajweed colours, waqf stop signs, and prostration verses",
        "Navigation by surah, juz, hizb, or page number",
        "Reading themes (Light, Sepia, Dark, Nedaa) independent of app appearance",
        "One-page or two-page spread, horizontal or vertical scrolling, three-speed auto-scroll",
        "Optional weekly Friday reminder for Surah Al-Kahf",
        "Share a verse as a mushaf image or as text",
        "Resumable, pausable downloads with read-while-downloading"
      ]
    },
    {
      "@type": "FAQPage",
      "about": appRef,
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Which mushaf does Nedaa use?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The Madinah Mushaf from the King Fahd Glorious Qur'an Printing Complex, in three editions: 1405 (QCF v1), 1420 (QCF v2), and 1439 (QCF v4, with full tajweed colouring). All three use the standard 604-page layout."
          }
        },
        {
          "@type": "Question",
          "name": "Does the Quran reader work offline?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, once you have downloaded an edition. Text mode asks for no edition at all, only the small content file the app fetches once for both modes. Recitation works offline for surahs you have downloaded."
          }
        },
        {
          "@type": "Question",
          "name": "Can I follow the recitation on the page?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Read-along highlights either the whole verse or the individual word as it is recited, and turns pages as the recitation moves. Reciters are available in Murattal, Mujawwad, and Tajweed styles."
          }
        },
        {
          "@type": "Question",
          "name": "Can I make the text bigger?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "In text mode, yes: from 20 to 48 points, by stepper or by pinching. The page-image mushaf reproduces a printed page, so its type is fixed; use text mode, or the Bigger text layout option, if the print is too small."
          }
        },
        {
          "@type": "Question",
          "name": "What are \"similar verses\"?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The mutashabihat, verses that closely resemble one another and are a common source of error when memorising. Nedaa marks them, shows the pair together, and lets you attach your own memory aid."
          }
        },
        {
          "@type": "Question",
          "name": "Where does the Quran text come from?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The text is from the Tanzil Project, under CC-BY 3.0. The UthmanicHafs font and the page layout are the King Fahd Glorious Qur'an Printing Complex's work. Verse divisions and recitation timings come from the Quranic Universal Library (QUL) by Tarteel. Recitation audio comes from QuranicAudio and quran.com, mirrored via QUL. All of it is credited in the app's Acknowledgements screen."
          }
        },
        {
          "@type": "Question",
          "name": "Does Nedaa sell my data?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Nedaa does not collect personal data and has nothing to sell. No advertising or tracking SDKs, no account. The anonymous play and download counts described above are the only Quran-related data that leaves your device, and you can switch them off."
          }
        },
        {
          "@type": "Question",
          "name": "Is Nedaa free?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Free, no ads, no paywalls, no subscriptions, no premium tier. The Quran reader is not a paid tier of anything."
          }
        }
      ]
    }
  ]
}
