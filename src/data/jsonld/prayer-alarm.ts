import { appIdentity, appRef } from './app';

export default 
{
  "@context": "https://schema.org",
  "@graph": [
    {
      ...appIdentity,
      "description": "Free, open-source, privacy-first prayer-times app with real OS-level Fajr and Jummah alarms — Apple AlarmKit on iOS 26+ (alarm feature requires iOS 26; not available on earlier iOS) and a native foreground alarm service on Android. In-app dismiss layer enforces wake-up challenges before the alarm stops. Includes a Huawei-only build for non-GMS devices.",
      "featureList": [
        "Real OS-level Fajr and Jummah alarms via Apple AlarmKit on iOS 26+",
        "Native Android foreground alarm service with full-screen lock-screen takeover",
        "Optional wake-up tasks (tapping, math, repeat the pattern) enforced in-app — the system stop button opens the task in Nedaa instead of ending the alarm",
        "Custom Athan sound per alarm type",
        "Huawei AppGallery build with no Google Mobile Services dependencies",
        "Bypasses Do Not Disturb and silent mode"
      ]
    },
    {
      "@type": "FAQPage",
      "about": appRef,
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Why does my current prayer app fail to wake me up?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Most prayer apps schedule notifications, not alarms. Notifications respect your Do Not Disturb / Focus settings and your media-volume settings, so on a silenced phone overnight they often produce a quiet chime, or no audible signal at all, and you sleep through it. Real OS-level alarms bypass silent mode and require active dismissal."
          }
        },
        {
          "@type": "Question",
          "name": "What is AlarmKit and what iOS version do I need?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "AlarmKit is the iOS system framework, introduced in iOS 26, that lets third-party apps schedule real alarms. AlarmKit-scheduled alarms behave like the system Clock app's alarms. Nedaa's alarm feature requires iOS 26."
          }
        },
        {
          "@type": "Question",
          "name": "Does the alarm work if I close Nedaa?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. On iOS, the OS handles the trigger via AlarmKit independent of whether the app is running. On Android, the alarm is registered with AlarmManager and triggers a foreground service even after the app is swept from recents. On Android, alarms also re-register on device reboot."
          }
        },
        {
          "@type": "Question",
          "name": "Does the alarm work if my phone is in Do Not Disturb / Focus mode?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Real alarms override silent and DND modes, and both AlarmKit on iOS and Android's alarm stream behave this way."
          }
        },
        {
          "@type": "Question",
          "name": "Will Nedaa work on my Huawei phone without Google services?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Nedaa ships a dedicated production-hms build on Huawei AppGallery with no GMS dependencies. Prayer times, alarms, athkar, and the Qibla compass all work on Huawei devices that lack GMS."
          }
        },
        {
          "@type": "Question",
          "name": "Can I use my own Athan sound?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. You can supply a custom audio file as the alarm sound, per alarm type. The file stays on your device."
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
