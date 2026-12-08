// With timelapse layers on the page the change plays the hours between day
// and night; without them, or with reduced motion, it is instant.
type Theme = 'light' | 'dark';

const root = document.documentElement;
const button = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

const current = (): Theme => (root.dataset.theme === 'dark' ? 'dark' : 'light');

const set = (theme: Theme) => {
  root.dataset.theme = theme;
  button?.setAttribute('aria-pressed', String(theme === 'dark'));
};

const layer = (id: string) => document.querySelector<HTMLElement>(`[data-lapse-layer="${id}"]`);
const show = (id: string, how?: string) => {
  const l = layer(id);
  if (how) l?.toggleAttribute(how, true);
  l?.toggleAttribute('data-on', true);
};
const hide = (id: string, how?: string) => {
  const l = layer(id);
  l?.removeAttribute('data-slow');
  l?.removeAttribute('data-now');
  if (how) l?.toggleAttribute(how, true);
  l?.removeAttribute('data-on');
};

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const step = () => parseFloat(getComputedStyle(root).getPropertyValue('--nedaa-motion-sky')) * 0.75;

// Night falls again over every horizon that was already lit.
const replay = () => {
  for (const el of document.querySelectorAll<HTMLElement>('[data-lit]')) {
    el.removeAttribute('data-lit');
    void el.offsetWidth;
    el.setAttribute('data-lit', '');
  }
};

// The colours of everything on the page cross over in one fade.
const cross = (change: () => void) =>
  document.startViewTransition ? document.startViewTransition(change).finished : Promise.resolve(change());

const lapse: Record<Theme, () => Promise<void>> = {
  dark: async () => {
    const s = step();
    root.dataset.lapse = 'dusk';
    show('l-asr');
    await wait(s);
    show('l-maghrib');
    await wait(s);
    await cross(() => {
      set('dark');
      hide('l-asr', 'data-now');
      hide('l-maghrib', 'data-now');
      show('d-maghrib', 'data-now');
      root.dataset.lapse = 'night';
      replay();
    });
    hide('d-maghrib', 'data-slow');
    await wait(s * 3);
  },
  light: async () => {
    const s = step();
    root.dataset.lapse = 'late';
    show('d-dawn');
    await wait(s * 1.5);
    await cross(() => {
      set('light');
      hide('d-dawn', 'data-now');
      show('l-dawn', 'data-now');
      root.dataset.lapse = 'dawn';
    });
    hide('l-dawn', 'data-slow');
    await wait(s * 3.5);
  },
};

set(current());

let turning = false;
button?.addEventListener('click', async () => {
  if (turning) return;
  const next: Theme = current() === 'dark' ? 'light' : 'dark';
  try {
    localStorage.setItem('nedaa.theme', next);
  } catch {}
  if (calm || !layer('l-asr')) return set(next);
  turning = true;
  try {
    await lapse[next]();
  } finally {
    delete root.dataset.lapse;
    turning = false;
  }
});
