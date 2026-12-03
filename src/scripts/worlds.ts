/** The Worlds page: the country filter shows only the worlds of the chosen country.
 *  A world's page: the thumbnails swap the large picture or the teaser video, the route tabs swap the route's figures and
 *  elevation, and the choice in the buy box (complete world or one route) sets where Buy leads and
 *  shows the chosen route. */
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
  document.querySelectorAll<HTMLButtonElement>('.thumbs button').forEach((b, _, all) =>
    b.addEventListener('click', () => {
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
      all.forEach((x) => x.setAttribute('aria-current', String(x === b)));
    }),
  );
  document.querySelectorAll<HTMLButtonElement>('.route-tabs [role="tab"]').forEach((tab, _, all) =>
    tab.addEventListener('click', () => {
      all.forEach((x) => {
        x.setAttribute('aria-selected', String(x === tab));
        document.getElementById(x.getAttribute('aria-controls')!)?.toggleAttribute('hidden', x !== tab);
      });
    }),
  );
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
