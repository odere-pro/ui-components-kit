import { copy } from '@odere-pro/ui-components-kit-core';
import { bindInspect } from './inspect/bind.ts';
import { bindSwatch } from './swatch.ts';
import { bindContrastRow, bindContrastStep } from './contrast-rows.ts';

export type KitOptions = copy.CopyOptions & { writer?: copy.TextWriter };

const bindAll = (
  scope: ParentNode,
  selector: string,
  bind: (root: HTMLElement) => () => void,
): (() => void)[] =>
  [...scope.querySelectorAll<HTMLElement>(selector)]
    .filter((root) => root.dataset.kitBound === undefined)
    .map((root) => {
      root.dataset.kitBound = '';
      const stop = bind(root);
      return () => {
        stop();
        delete root.dataset.kitBound;
      };
    });

export const bindKit = (scope: ParentNode, options: KitOptions = {}): (() => void) => {
  const { writer = navigator.clipboard, ...copyOptions } = options;
  const stops = [
    ...bindAll(scope, '[data-kit-swatch]', (root) => bindSwatch(root, writer, copyOptions)),
    ...bindAll(scope, '[data-kit-copy]', (root) => copy.bindCopy(root, writer, copyOptions)),
    ...bindAll(scope, '[data-kit-contrast]', bindContrastRow),
    ...bindAll(scope, '[data-kit-step]', bindContrastStep),
    ...bindAll(scope, '[data-kit-inspect]', bindInspect),
  ];
  return () => stops.forEach((stop) => stop());
};
