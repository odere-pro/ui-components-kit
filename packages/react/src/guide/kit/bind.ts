import { copy } from '@odere-pro/ui-components-kit-core';
import { bindInspect } from './inspect/bind.ts';
import { bindSwatch } from './swatch.ts';
import { bindContrastRow, bindContrastStep } from './contrast-rows.ts';

export type KitOptions = copy.CopyOptions & { writer?: copy.TextWriter };

type BindTool = (
  root: HTMLElement,
  writer: copy.TextWriter,
  options: copy.CopyOptions,
) => () => void;

const tools: Readonly<Record<string, BindTool>> = {
  '[data-kit-swatch]': bindSwatch,
  '[data-kit-copy]': copy.bindCopy,
  '[data-kit-contrast]': bindContrastRow,
  '[data-kit-step]': bindContrastStep,
  '[data-kit-inspect]': bindInspect,
};

const bindTools = (roots: readonly HTMLElement[], options: KitOptions): (() => void) => {
  const { writer = navigator.clipboard, ...copyOptions } = options;
  const stops = Object.entries(tools).flatMap(([selector, bind]) =>
    roots
      .filter((root) => root.matches(selector) && root.dataset.kitBound === undefined)
      .map((root) => {
        root.dataset.kitBound = '';
        const stop = bind(root, writer, copyOptions);
        return () => {
          stop();
          delete root.dataset.kitBound;
        };
      }),
  );
  return () => stops.forEach((stop) => stop());
};

export const bindKit = (scope: ParentNode, options: KitOptions = {}): (() => void) =>
  bindTools([...scope.querySelectorAll<HTMLElement>(Object.keys(tools).join())], options);

export const bindKitTool = (root: HTMLElement): (() => void) => bindTools([root], {});
