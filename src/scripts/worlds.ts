/** A world's page: the thumbnails swap the large picture, and the route tabs swap the elevation profile. */
export function initWorlds() {
  const main = document.getElementById('gallery-main') as HTMLImageElement | null;
  document.querySelectorAll<HTMLButtonElement>('.thumbs button').forEach((b, _, all) =>
    b.addEventListener('click', () => {
      if (!main) return;
      main.removeAttribute('srcset');
      main.src = b.dataset.large!;
      main.alt = b.dataset.alt ?? '';
      all.forEach((x) => x.setAttribute('aria-current', String(x === b)));
    }),
  );
  document.querySelectorAll<HTMLButtonElement>('.route-tabs [role="tab"]').forEach((tab, _, all) =>
    tab.addEventListener('click', () => {
      all.forEach((x) => {
        x.setAttribute('aria-selected', String(x === tab));
        // The panels are SVG drawings, which have no hidden property, so the attribute is set.
        document.getElementById(x.getAttribute('aria-controls')!)?.toggleAttribute('hidden', x !== tab);
      });
    }),
  );
}
