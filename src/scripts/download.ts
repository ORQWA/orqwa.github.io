import { RELEASES_PAGE } from '../lib/assets';
import { store } from './util';

/** Once the app's download has started, the download page offers what to fetch alongside it: the
 *  sample world, which is large, and the way to more worlds. It opens once a visit, and not for a
 *  button that only leads to the releases page (the file wasn't found), which starts no download.
 *  On a phone or tablet (no mouse or trackpad) it opens only for the Android app: any other
 *  download there is for a computer, and the world would be too. */
export function initDownload() {
  const dialog = document.getElementById('dl-next') as HTMLDialogElement | null;
  if (!dialog) return;
  const session = store('session');
  document.querySelectorAll<HTMLAnchorElement>('.panel a[data-asset]').forEach((a) =>
    a.addEventListener('click', () => {
      if (a.href === RELEASES_PAGE || dialog.open || session.get('orqwa-dl-next')) return;
      if (a.dataset.asset !== 'android' && !matchMedia('(any-pointer: fine)').matches) return;
      session.set('orqwa-dl-next', '1');
      dialog.showModal();
      document.dispatchEvent(new CustomEvent('orqwa:modal', { detail: true }));
    }),
  );
  dialog.querySelector('.dl-next-close')?.addEventListener('click', () => dialog.close());
  dialog.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => dialog.close()));
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => document.dispatchEvent(new CustomEvent('orqwa:modal', { detail: false })));
}
