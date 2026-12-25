import { popoverPanel } from '@odere-pro/ui-components-kit-core';
import { bindExample } from '../shared/bind-example.ts';
import { find } from '../shared/find.ts';

export const bindReadingProgress = bindExample('reading-progress', (root, signal) => {
  const list = find(root, '.reading-progress-list');
  list.addEventListener(
    'click',
    ({ target }) => {
      if (target instanceof Element && target.closest('a')) popoverPanel.closePopover(list);
    },
    { signal },
  );
});
