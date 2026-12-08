import { reduceMotion } from './util';

/**
 * The featured world's banner fades through its pictures, one every few seconds. It waits while the
 * banner is out of view, the tab is hidden, or the pointer or keyboard focus is on it, and stops for
 * good with its pause button. With reduced motion it doesn't run, and the first picture stays.
 */
const EVERY = 6000;

export function initSlides() {
  if (reduceMotion()) return;
  document.querySelectorAll<HTMLElement>('[data-slides]').forEach((box) => {
    const pics = [...box.querySelectorAll<HTMLImageElement>(':scope > img')];
    const pause = box.querySelector<HTMLButtonElement>('.slides-pause');
    if (pics.length < 2 || !pause) return;
    const banner = box.closest<HTMLElement>('.feature') ?? box;
    let at = 0, seen = false, held = false, stopped = false;

    // The other pictures load once the banner is near, not with the page.
    const near = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) pics.forEach((p) => { p.loading = 'eager'; });
    }, { rootMargin: '200px' });
    near.observe(box);
    banner.addEventListener('pointerenter', () => { held = true; });
    banner.addEventListener('pointerleave', () => { held = false; });
    banner.addEventListener('focusin', () => { held = true; });
    banner.addEventListener('focusout', () => { held = false; });

    pause.hidden = false;
    pause.addEventListener('click', () => {
      stopped = !stopped;
      pause.setAttribute('aria-pressed', String(stopped));
      pause.setAttribute('aria-label', (stopped ? pause.dataset.labelPlay : pause.dataset.labelPause) ?? '');
    });

    setInterval(() => {
      if (stopped || held || !seen || document.hidden) return;
      const next = pics[(at + 1) % pics.length];
      // Never fade to a picture that hasn't arrived yet.
      if (!next.complete || !next.naturalWidth) return;
      pics[at].classList.remove('on');
      next.classList.add('on');
      at = (at + 1) % pics.length;
    }, EVERY);
  });
}
