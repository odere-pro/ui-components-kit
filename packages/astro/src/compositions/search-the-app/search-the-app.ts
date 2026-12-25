import { toastMessages } from '@odere-pro/ui-components-kit-core';
import { bindExample } from '../shared/bind-example.ts';
import { find, giveTitleFocus } from '../shared/find.ts';

export const bindSearchTheApp = bindExample('search-the-app', (root, signal) => {
  const toast = find(root, '[data-ui-toast]');

  const goTo = (): void => {
    const target = document.getElementById(location.hash.slice(1));
    const title = target?.querySelector<HTMLElement>('[data-part="title"]');
    if (title && root.contains(title)) giveTitleFocus(title);
  };

  const goAgain = (event: MouseEvent): void => {
    const link = event.target instanceof Element ? event.target.closest('a') : null;
    const newTab = event.ctrlKey || event.metaKey || event.shiftKey || event.altKey;
    if (newTab || !link?.matches('[data-part="result"]') || link.hash !== location.hash) return;
    event.preventDefault();
    goTo();
  };

  const showDetail = (on: boolean): void => {
    root.toggleAttribute('data-less', !on);
  };

  window.addEventListener('hashchange', goTo, { signal });
  root.addEventListener('click', goAgain, { signal });
  root.addEventListener(
    'choose',
    () => {
      showDetail(false);
      toastMessages.showToast(toast, { message: 'The cards show less', actionLabel: 'Undo' });
    },
    { signal },
  );
  toast.addEventListener('action', () => showDetail(true), { signal });
});
