import { filters as filtering } from '@odere-pro/ui-components-kit-core';

export const bindWithPart = (root: HTMLElement): (() => void) => {
  const findPart = () => filtering.filteredPart(root);
  let found = findPart();
  let stop = filtering.bindFilterBar(root);
  const bindAgain = () => {
    stop();
    found = findPart();
    stop = filtering.bindFilterBar(root);
  };
  const filterAgain = () =>
    root.querySelector('[data-value][aria-pressed="true"]')?.dispatchEvent(new MouseEvent('click'));
  const observer = new MutationObserver((changes) => {
    if (findPart() !== found) bindAgain();
    else if (changes.some((change) => filtering.changesItems(root, change, found)))
      if (root.hidden) bindAgain();
      else filterAgain();
  });
  observer.observe(root.ownerDocument, {
    attributeFilter: ['data-values', 'data-name', 'id'],
    characterData: true,
    childList: true,
    subtree: true,
  });
  return () => {
    observer.disconnect();
    stop();
  };
};
