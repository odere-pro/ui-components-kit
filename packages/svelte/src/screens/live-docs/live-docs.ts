import { popoverPanel } from '@odere-pro/ui-components-kit-core';
import { bindExample } from '../../compositions/shared/bind-example.ts';

export const bindLiveDocs = bindExample('live-docs', (root, signal) => {
  const list = root.querySelector<HTMLElement>('.live-docs-list');
  list?.addEventListener(
    'click',
    ({ target }) => {
      if (target instanceof Element && target.closest('a')) popoverPanel.closePopover(list);
    },
    { signal },
  );
});
