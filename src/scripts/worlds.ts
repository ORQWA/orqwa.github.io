import { reduceMotion } from './util';

/** The Worlds page: the country filter shows only the worlds of the chosen country.
 *  A world's page: the thumbnails, in one row that scrolls sideways, swap the large picture or the teaser
 *  video, the route tabs swap the route's figures and elevation, pointing at a route's elevation shows the
 *  distance and height there and the place on the route seen from above, and the choice in the buy box
 *  (complete world or one route) sets where Buy leads and shows the chosen route. */
export function initWorlds() {
  const main = document.getElementById('gallery-main') as HTMLImageElement | null;
  const video = document.getElementById('gallery-video') as HTMLVideoElement | null;
  const play = document.getElementById('gallery-play') as HTMLButtonElement | null;
  // The teaser plays only when asked; the big button sits on its still until then and while paused.
  // Its own controls (there for pages without scripts) show once it has started.
  if (video) video.controls = false;
  play?.addEventListener('click', () => void video?.play());
  video?.addEventListener('play', () => { if (play) play.hidden = true; video.controls = true; });
  video?.addEventListener('pause', () => { if (play) play.hidden = false; });
  // While the teaser plays, the screen stays on. The browser lets go of that when the tab is hidden,
  // so it is asked for again on coming back.
  let lock: Promise<WakeLockSentinel | null> | null = null;
  const wake = () => {
    if (!video || lock || video.paused || document.hidden || !('wakeLock' in navigator)) return;
    lock = navigator.wakeLock.request('screen').then(
      (s) => { s.addEventListener('release', () => { lock = null; }); return s; },
      () => (lock = null),
    );
  };
  video?.addEventListener('playing', wake);
  video?.addEventListener('pause', () => void lock?.then((s) => s?.release()));
  document.addEventListener('visibilitychange', wake);
  const strip = document.querySelector<HTMLElement>('.thumbs');
  const thumbs = [...document.querySelectorAll<HTMLButtonElement>('.thumbs button')];
  // A thumbnail shows its picture or the teaser large, and moves to the middle of its row so the
  // next ones come into view.
  const show = (b: HTMLButtonElement) => {
    if (!main) return;
    const showVideo = 'video' in b.dataset;
    if (video) {
      video.hidden = !showVideo;
      if (play) play.hidden = !showVideo || !video.paused;
      if (!showVideo) video.pause();
    }
    main.hidden = showVideo;
    if (!showVideo) {
      main.removeAttribute('srcset');
      main.src = b.dataset.large!;
      main.alt = b.dataset.alt ?? '';
    }
    thumbs.forEach((x) => x.setAttribute('aria-current', String(x === b)));
    strip?.scrollTo({ left: b.offsetLeft - (strip.clientWidth - b.offsetWidth) / 2, behavior: reduceMotion() ? 'auto' : 'smooth' });
  };
  const step = (by: number) => {
    const at = thumbs.findIndex((x) => x.getAttribute('aria-current') === 'true');
    const to = thumbs[Math.min(thumbs.length - 1, Math.max(0, at + by))];
    show(to);
    return to;
  };
  thumbs.forEach((b) => b.addEventListener('click', () => show(b)));
  // The arrow keys step along the thumbnails, and a swipe across the large picture does too
  // (not on the teaser once it plays, whose own controls take the touch).
  strip?.addEventListener('keydown', (e) => {
    const by = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!by) return;
    e.preventDefault();
    step(by).focus({ preventScroll: true });
  });
  const stage = main?.parentElement;
  let swipeFrom: number | null = null;
  stage?.addEventListener('pointerdown', (e) => {
    swipeFrom = e.pointerType === 'mouse' || (e.target === video && video?.controls) ? null : e.clientX;
  });
  stage?.addEventListener('pointerup', (e) => {
    if (swipeFrom === null) return;
    const dx = e.clientX - swipeFrom;
    swipeFrom = null;
    if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
  });
  stage?.addEventListener('pointercancel', () => { swipeFrom = null; });
  document.querySelectorAll<HTMLButtonElement>('.route-tabs [role="tab"]').forEach((tab, _, all) =>
    tab.addEventListener('click', () => {
      all.forEach((x) => {
        x.setAttribute('aria-selected', String(x === tab));
        document.getElementById(x.getAttribute('aria-controls')!)?.toggleAttribute('hidden', x !== tab);
      });
    }),
  );
  document.querySelectorAll<HTMLElement>('.route-figs').forEach(initProfile);
  const buy = document.getElementById('buy-main') as HTMLAnchorElement | null;
  document.querySelectorAll<HTMLInputElement>('.buy-opts input').forEach((input) =>
    input.addEventListener('change', () => {
      if (!buy || !input.checked) return;
      buy.href = input.dataset.href!;
      buy.dataset.umamiEvent = input.dataset.route ? 'Buy route' : 'Buy world';
      if (input.dataset.route) buy.dataset.umamiEventRoute = input.dataset.route;
      else delete buy.dataset.umamiEventRoute;
      if (input.dataset.tab) document.getElementById(input.dataset.tab)?.click();
    }),
  );
  const filter = document.querySelector<HTMLElement>('.country-filter');
  if (filter) {
    const buttons = filter.querySelectorAll<HTMLButtonElement>('button');
    const cards = document.querySelectorAll<HTMLElement>('.worlds .world');
    buttons.forEach((b) => b.addEventListener('click', () => {
      buttons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      cards.forEach((c) => { c.hidden = !!b.dataset.country && c.dataset.country !== b.dataset.country; });
    }));
    filter.hidden = false;
  }
}

/** A route's elevation and its line from above (Profile.astro, RouteLine.astro): the pointer's place
 *  along the profile, with its distance and height, and the same share of the line's length on the
 *  route. The line is thinned, so its length differs from the route's by a few metres at most. */
function initProfile(figs: HTMLElement) {
  const svg = figs.querySelector<SVGSVGElement>('svg.profile');
  const cur = svg?.querySelector<SVGGElement>('.cur');
  if (!svg || !cur) return;
  const pts: [number, number][] = JSON.parse(svg.dataset.profile!);
  const km = Number(svg.dataset.km);
  const [l, r, t, b, y0, y1] = svg.dataset.frame!.split(',').map(Number);
  const fmt = (x: number, d: number) => x.toLocaleString(svg.dataset.locale, { minimumFractionDigits: d, maximumFractionDigits: d });
  const [mark, dot, label] = [cur.querySelector('line')!, cur.querySelector('circle')!, cur.querySelector('text')!];
  const route = figs.querySelector<SVGPathElement>('.route-line .ln');
  const here = figs.querySelector<SVGCircleElement>('.route-line .here');

  const show = (e: PointerEvent) => {
    const ctm = svg.getScreenCTM();
    if (!ctm) return;
    const x = Math.min(r, Math.max(l, new DOMPoint(e.clientX, e.clientY).matrixTransform(ctm.inverse()).x));
    const at = ((x - l) / (r - l)) * km;
    // The height at that distance, between the two profile points around it.
    let i = pts.findIndex((p) => p[0] >= at);
    if (i < 1) i = i === 0 ? 1 : pts.length - 1;
    const [[k0, m0], [k1, m1]] = [pts[i - 1], pts[i]];
    const m = m0 + (k1 > k0 ? (at - k0) / (k1 - k0) : 0) * (m1 - m0);
    const y = t + (1 - (m - y0) / (y1 - y0)) * (b - t);
    mark.setAttribute('transform', `translate(${x} 0)`);
    dot.setAttribute('cx', String(x));
    dot.setAttribute('cy', String(y));
    label.textContent = `${fmt(at, 1)} km · ${fmt(m, 0)} m`;
    // The label stays inside the chart, beside the mark near either end.
    const w = label.getComputedTextLength() / 2 + 2;
    label.setAttribute('x', String(Math.min(r - w, Math.max(l + w, x))));
    if (route && here) {
      const p = route.getPointAtLength((at / km) * route.getTotalLength());
      here.setAttribute('cx', String(p.x));
      here.setAttribute('cy', String(p.y));
    }
    figs.classList.add('on');
  };
  const hide = () => figs.classList.remove('on');
  svg.addEventListener('pointermove', show);
  svg.addEventListener('pointerdown', show);
  // A touch keeps its place after the finger lifts, until the page scrolls it away or another touch moves it.
  svg.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') hide(); });
  svg.addEventListener('pointercancel', hide);
}
