import { bindExample } from '../shared/bind-example.ts';
import { find, giveTitleFocus } from '../shared/find.ts';

export const bindAccountMenu = bindExample('account-menu', (root, signal) => {
  const pages = [...root.querySelectorAll<HTMLElement>('[data-page]')];
  const menu = find(root, '.ui-menu');

  const open = (id: string): void => {
    for (const page of pages) page.hidden = page.dataset.page !== id;
    menu.hidden = id === 'sign-out';
    giveTitleFocus(find(root, `[data-page="${id}"] > h2`));
  };

  menu.addEventListener(
    'choose',
    (event) => open((event as CustomEvent<{ value: string }>).detail.value),
    { signal },
  );
  for (const page of pages)
    page
      .querySelector<HTMLButtonElement>('button')
      ?.addEventListener('click', () => open('orders'), { signal });
});
