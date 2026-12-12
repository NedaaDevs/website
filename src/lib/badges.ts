import type { Store } from '@/lib/store';

export type Badge = { src: string; w: number; h: number };

// The stores' own badges, in the page's language. Each store forbids
// recolouring or rewording them, and Apple's goes first.
const appStore: Record<string, [number, number]> = { ur: [112, 41] };
const play: Record<string, [number, number]> = { ms: [646, 192] };
// Huawei ships no Urdu badge, and its English one only as PNG.
const appGallery: Record<string, string> = { ar: 'appgallery-ar.svg', ms: 'appgallery-ms.svg' };

const badge = (file: string, [w, h]: [number, number]): Badge => ({ src: `/badges/${file}`, w, h });

export const storeBadge = (store: Store, lang: string): Badge => {
  if (store === 'ios') return badge(`app-store-${lang}.svg`, appStore[lang] ?? [120, 40]);
  if (store === 'android') return badge(`google-play-${lang}.png`, play[lang] ?? [564, 168]);
  return badge(appGallery[lang] ?? 'appgallery-en.png', [320, 96]);
};
