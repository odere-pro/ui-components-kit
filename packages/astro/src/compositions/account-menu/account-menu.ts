import { bindExample } from '../shared/bind-example.ts';
import { find, giveTitleFocus } from '../shared/find.ts';

export const bindAccountMenu = bindExample('account-menu', (root, signal) => {
  const pages = [...root.querySelectorAll<HTMLElement>('[data-page]')];
  const links = [...root.querySelectorAll<HTMLAnchorElement>('.ui-app-nav a')];
  const pageName = find(root, '[data-part="page-name"]');
  const menu = find(root, '.ui-menu');
  const parts = [
    menu,
    find(root, '[data-part="menu-button"]'),
    ...root.querySelectorAll<HTMLElement>('.ui-app-nav li'),
  ];

  const open = (id: string): void => {
    for (const page of pages) page.hidden = page.dataset.page !== id;
    for (const part of parts) part.hidden = id === 'sign-out';
    for (const link of links)
      if (link.hash === `#page-${id}`) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    const title = find(root, `[data-page="${id}"] > h2`);
    pageName.textContent = title.textContent;
    giveTitleFocus(title);
  };

  menu.addEventListener(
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
