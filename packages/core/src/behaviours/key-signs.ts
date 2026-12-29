import { bindEach, bindOnce } from './shared/bind.ts';
import { onMac } from './shared/shortcut.ts';

export const bindKbd = (root: HTMLElement): (() => void) =>
  bindOnce(root, () => {
    const sets = [...root.querySelectorAll<HTMLElement>(':scope > [data-ui-mac]')];
    if (sets.length === 0) return undefined;
    const first = sets.map((keys) => ({ keys, hidden: keys.hidden }));
    const mac = onMac();
    for (const keys of sets) keys.hidden = (keys.dataset.uiMac === 'true') !== mac;
    return () => {
      for (const { keys, hidden } of first) keys.hidden = hidden;
    };
  });

export const bindKbds = (scope: ParentNode): (() => void) =>
  bindEach(scope, '[data-ui-kbd]', bindKbd);
