import { bindExample } from '../shared/bind-example.ts';
import { find, giveTitleFocus } from '../shared/find.ts';

export const bindAccountMenu = bindExample('account-menu', (root, signal) => {
  const pages = [...root.querySelectorAll<HTMLElement>('[data-page]')];
  const links = [...root.querySelectorAll<HTMLAnchorElement>('.ui-app-nav a')];
  const pageName = find(root, '[data-part="page-name"]');
  const bar = find(root, '.ui-app-nav');
  const name = find(root, '[data-app-name]');

  const open = (id: string): void => {
    for (const page of pages) page.hidden = page.dataset.page !== id;
    bar.hidden = id === 'sign-out';
    name.hidden = id !== 'sign-out';
    for (const link of links) link.removeAttribute('aria-current');
    const current = links.find(({ hash }) => hash === `#page-${id}`);
    current?.setAttribute('aria-current', 'page');
    const title = find(root, `[data-page="${id}"] > h2`);
    pageName.textContent = (current ?? title).textContent;
    giveTitleFocus(title);
  };

  find(root, '.ui-menu').addEventListener(
    'choose',
    (event) => open((event as CustomEvent<{ value: string }>).detail.value),
    { signal },
  );
  for (const link of links)
    link.addEventListener(
      'click',
      (event) => {
        event.preventDefault();
        open(link.hash.replace('#page-', ''));
      },
      { signal },
    );
  for (const page of pages)
    page
      .querySelector<HTMLButtonElement>('button')
      ?.addEventListener('click', () => open('orders'), { signal });
});
