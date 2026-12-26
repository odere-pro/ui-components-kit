import { filters as filtering } from '@odere-pro/ui-components-kit-core';

const changesRows = ({ type, target }: MutationRecord, table: Element | null): boolean =>
  table?.contains(target) === true &&
  (type === 'attributes' || (target as Element).matches('table, tbody'));

export const bindWithTable = (root: HTMLElement): (() => void) => {
  const page = root.ownerDocument;
  const findTable = () => page.getElementById(root.dataset.table ?? '');
  let found = findTable();
  let stop = filtering.bindFilterBar(root);
  const bindAgain = () => {
    stop();
    found = findTable();
    stop = filtering.bindFilterBar(root);
  };
  const filterAgain = () =>
    root.querySelector('[data-value][aria-pressed="true"]')?.dispatchEvent(new MouseEvent('click'));
  const observer = new MutationObserver((changes) => {
    if (findTable() !== found) bindAgain();
    else if (changes.some((change) => changesRows(change, found)))
      if (root.hidden) bindAgain();
      else filterAgain();
  });
  observer.observe(page, {
    attributeFilter: ['data-values', 'id'],
    childList: true,
    subtree: true,
  });
  return () => {
    observer.disconnect();
    stop();
  };
};
