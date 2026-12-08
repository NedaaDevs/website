import { animate } from 'motion/mini';
import { inView, stagger } from 'motion';

const root = document.documentElement;
const moving = 'motion' in root.dataset;
const screens = [...document.querySelectorAll<HTMLElement>('.nedaa-screen')];

// A screen owns the sky while it crosses the middle of the window.
const layers = [...document.querySelectorAll<HTMLElement>('.nedaa-ground__next')];
const setHour = (hour: number) => {
  for (const l of layers) l.toggleAttribute('data-on', Number(l.dataset.hour) <= hour);
};
const sky = new IntersectionObserver(
  (entries) => {
    for (const e of entries) if (e.isIntersecting) setHour(Number((e.target as HTMLElement).dataset.hour));
  },
  { rootMargin: '-50% 0px -50% 0px' },
);
for (const s of screens) sky.observe(s);

// Tonight's phase from the mean lunar month: the date alone, no location.
// 0 is a new moon, 0.5 a full one.
const LUNAR_MONTH = 29.530588853;
const KNOWN_NEW_MOON = Date.UTC(2000, 0, 6, 18, 14);
const days = (Date.now() - KNOWN_NEW_MOON) / 864e5;
const phase = (((days % LUNAR_MONTH) + LUNAR_MONTH) % LUNAR_MONTH) / LUNAR_MONTH;
const waxing = phase <= 0.5;
const k = Math.cos(2 * Math.PI * (waxing ? phase : 1 - phase));
const lit = document.querySelector<SVGPathElement>('.nedaa-moon__lit');
if (lit) {
  lit.setAttribute('d', `M0-10A10 10 0 0 1 0 10A${(10 * Math.abs(k)).toFixed(2)} 10 0 0 ${k > 0 ? 0 : 1} 0-10Z`);
  if (!waxing) lit.setAttribute('transform', 'scale(-1 1)');
}

// Night falls over a horizon once it is in view.
for (const horizon of document.querySelectorAll<HTMLElement>('[data-night]')) {
  inView(horizon, () => horizon.setAttribute('data-lit', ''), { amount: 0.3 });
}

// The visitor's own store leads the last screen.
const ua = navigator.userAgent;
const store = /iPad|iPhone|iPod/.test(ua)
  ? 'ios'
  : /HuaweiBrowser|HMSCore|HONOR/i.test(ua) || ua.includes('; HMS')
    ? 'huawei'
    : /Android/i.test(ua)
      ? 'android'
      : null;
if (store) {
  for (const a of document.querySelectorAll<HTMLElement>('[data-store]')) {
    a.classList.toggle('nedaa-button--outline', a.dataset.store !== store);
    if (a.dataset.store === store) a.parentElement?.prepend(a);
  }
}

// Content is visible until this runs, so a failed script hides nothing.
if (moving) {
  const token = (name: string) => getComputedStyle(root).getPropertyValue(name).trim();
  const seconds = (name: string) => parseFloat(token(name)) / 1000;
  const ease = (token('--nedaa-motion-ease-sheet').match(/[\d.]+/g) ?? []).map(Number) as [number, number, number, number];
  const lift = parseFloat(token('--nedaa-space-section'));
  const from = (el: HTMLElement) =>
    el.dataset.rise === 'shot'
      ? `translateY(${lift * 3}px) scale(0.96)`
      : el.dataset.rise === 'fade'
        ? 'none'
        : `translateY(${lift}px)`;

  for (const screen of screens) {
    const parts = [...screen.querySelectorAll<HTMLElement>('[data-rise]')];
    if (!parts.length) continue;
    for (const el of parts) el.style.opacity = '0';
    inView(
      screen,
      () => {
        parts.forEach((el, i) => {
          animate(
            el,
            { opacity: [0, 1], transform: [from(el), 'none'] },
            {
              duration: seconds('--nedaa-motion-sky'),
              delay: stagger(seconds('--nedaa-motion-press'))(i, parts.length),
              ease,
            },
          ).finished.then(() => {
            el.style.opacity = '';
          });
        });
      },
      { amount: 0.3 },
    );
  }
}
