import { bindEach, bindOnce } from './shared/bind.ts';
import { bindItemChoice } from './shared/item-choice.ts';
import { bindKbds } from './key-signs.ts';

export type { ItemChoice } from './shared/item-choice.ts';

export function bindStatusBar(root: HTMLElement): () => void {
  return bindOnce(root, () => {
    const stops = [bindKbds(root), bindItemChoice(root, 'button[data-value]')];
    return () => stops.forEach((stop) => stop());
  });
}

export const bindStatusBars = (scope: ParentNode): (() => void) =>
  bindEach(scope, '[data-ui-status-bar]', bindStatusBar);
