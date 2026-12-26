import { tooltipHint } from '@odere-pro/ui-components-kit-core';

export const bindToControl = (root: HTMLElement): (() => void) => {
  let stop = tooltipHint.bindTooltip(root);
  const hint = root.querySelector(':scope > [role="tooltip"]');
  const observer = new MutationObserver(() => {
    if (hint && root.querySelector(`[aria-describedby~="${hint.id}"]`)) return;
    stop();
    stop = tooltipHint.bindTooltip(root);
  });
  observer.observe(root, { childList: true, subtree: true });
  return () => {
    observer.disconnect();
    stop();
  };
};
