import { aura } from '@odere-pro/ui-components-kit-core';

export const bindWithContent = (root: HTMLElement): (() => void) => {
  let stop = aura.bindAgentAura(root);
  const changed = new MutationObserver(() => {
    stop();
    stop = aura.bindAgentAura(root);
  });
  changed.observe(root, { childList: true });
  return () => {
    changed.disconnect();
    stop();
  };
};
