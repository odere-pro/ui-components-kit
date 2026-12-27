import { aura } from '@odere-pro/ui-components-kit-core';

export const bindWithContent = (root: HTMLElement): (() => void) => {
  let stop: () => void;
  const start = (): void => {
    const unbind = aura.bindAgentAura(root);
    const changed = new MutationObserver(() => {
      stop();
      start();
    });
    changed.observe(root, { childList: true });
    stop = () => {
      changed.disconnect();
      unbind();
    };
  };
  start();
  return () => stop();
};
