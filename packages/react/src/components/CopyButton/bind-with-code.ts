import { copy } from '@odere-pro/ui-components-kit-core';

export const bindWithCode = (root: HTMLElement): (() => void) => {
  const bind = () => copy.bindCopy(root, navigator.clipboard);
  let code = root.querySelector('pre');
  let stop = bind();
  const observer = new MutationObserver(() => {
    const found = root.querySelector('pre');
    if (found !== null && found === code) return;
    stop();
    code = found;
    stop = bind();
  });
  observer.observe(root, { childList: true, subtree: true });
  return () => {
    observer.disconnect();
    stop();
  };
};
