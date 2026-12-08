---
title: "Accessibility in Nedaa: screen readers, text size and motion"
locale: en
published: true
last_updated: 2026-12-08
description: How Nedaa works with VoiceOver and TalkBack, larger text, Reduce Motion and Reduce Transparency, and what it does not do yet.
canonical: https://nedaa.app/docs/accessibility/
hreflang:
  - lang: en
    href: https://nedaa.app/docs/accessibility/
  - lang: ar
    href: https://nedaa.app/ar/docs/accessibility/
---

# Accessibility in Nedaa: screen readers, text size and motion

Nedaa is a free, open-source prayer-times app for iPhone and Android. This page says what the app does for people who use a screen reader, need larger text, or turn off motion and transparency on their phone. The last section lists what it does not do yet.

## Screen readers

Nedaa works with VoiceOver on iPhone and TalkBack on Android. Buttons, rows and switches have a name, a role and a state. Shapes that are only decoration are hidden from the reader.

Some screens say more than a label:

- **Prayer times.** Each prayer reads as its name and time, and the current one says so. The countdown reads as a sentence, such as "2 hours 10 minutes until Asr".
- **Alarm.** When the alarm rings, the app announces the prayer it rings for. The wake-up tasks are spoken too: a sum reads as "7 times 8", and the pattern task reads out the order to repeat.
- **Qibla.** The compass tells you which way to turn and by how many degrees, and how accurate the reading is. The phone's vibration changes as you get closer to the Qibla.
- **Quran.** The reader announces the page, the surah and the juz, and names each ayah marker.

Screen-reader text is complete in English and Arabic. Malay and Urdu have about half of it so far, and the rest is read in English.

## Text size

Nedaa has its own text size setting with four steps: Default, Large, Extra large and Maximum. Maximum is one and a half times Default. It resizes text across the app, except the Quran.

Nedaa does not follow the phone's text size setting. If your phone is set to large text, the app offers you the nearest step instead.

The Quran has a font size of its own, in the Quran settings, when the reader is in text mode. Mushaf pages keep the layout of the printed page, so their text does not resize. Use text mode when you need larger Quran text.

## Motion and transparency

Nedaa follows two phone settings, and applies a change as soon as you make it:

- **Reduce Motion** on iPhone, or **Remove animations** on Android. The app drops or shortens its animations: the moving sky, sheets and toasts sliding in, the press effect on buttons, and the change between the day and night themes.
- **Reduce Transparency** on iPhone. The tab bar, sheets and toasts turn from blurred to solid.

## Colour and contrast

Nedaa has a day theme and a night theme. Tests in the app's code hold text to a contrast of at least 4.5:1 against the skies and cards behind it.

## Touch and vibration

The standard touch target is 44 points, and 56 points in the tab bar. You can turn haptic feedback off in Settings, under Preferences.

## What Nedaa does not do yet

- Follow the phone's text size setting by itself. You pick a step in the app.
- Respond to Increase Contrast or Bold Text on iPhone.
- Enlarge the text of a Mushaf page.
- Speak every label in Malay and Urdu.

## Tell us what is missing

If something in Nedaa is hard to use with a screen reader, a switch or large text, tell us. Write to support [at] nedaa.app or open an issue at [github.com/NedaaDevs/nedaa](https://github.com/NedaaDevs/nedaa/issues). Say which phone you use and which screen you were on.
