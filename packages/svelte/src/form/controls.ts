import { sliderText } from '@odere-pro/ui-components-kit-core';
import type { Control } from '../two-way.svelte.ts';

type Text = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

const controlIn = <T extends Element = Text>(root: HTMLElement): T | null =>
  root.querySelector<T>('[data-part="control"]');

const boxesIn = (root: HTMLElement): HTMLInputElement[] => [...root.querySelectorAll('input')];

const writeText = (control: Text, text: string): void => {
  const caret = control instanceof HTMLSelectElement ? null : control.selectionStart;
  const isAtEnd = caret === control.value.length;
  control.value = text;
  if (caret === null || isAtEnd || control instanceof HTMLSelectElement) return;
  control.setSelectionRange(caret, caret);
};

export const textControl: Control<string> = {
  read: (root) => controlIn(root)?.value,
  show: (root, next = '') => {
    const control = controlIn(root);
    if (control && control.value !== next) writeText(control, next);
  },
};

export const rangeControl = (valueLabel: () => string | undefined): Control<number> => ({
  read: (root) => controlIn<HTMLInputElement>(root)?.valueAsNumber,
  show: (root, next) => {
    const control = controlIn<HTMLInputElement>(root);
    const shown = root.querySelector('[data-part="value"]');
    if (!control || !shown || next === undefined) return;
    control.valueAsNumber = next;
    const text = sliderText(control.value, valueLabel());
    shown.textContent = text;
    if (valueLabel() !== undefined) control.setAttribute('aria-valuetext', text);
  },
});

export const tickControl = (hearsPage = false): Control<boolean> => ({
  hearsPage,
  read: (root) => controlIn<HTMLInputElement>(root)?.checked,
  show: (root, next) => {
    const control = controlIn<HTMLInputElement>(root);
    if (control) control.checked = next === true;
  },
});

export const someControl = (given: () => boolean | null | undefined): Control<boolean> => ({
  read: (root) => {
    if (controlIn<HTMLInputElement>(root)?.indeterminate) return true;
    return given() === true ? false : (given() ?? undefined);
  },
  show: (root, next) => {
    const control = controlIn<HTMLInputElement>(root);
    if (control) control.indeterminate = next === true;
  },
});

export const choiceControl: Control<string> = {
  read: (root) => boxesIn(root).find(({ checked }) => checked)?.value,
  show: (root, next) => {
    for (const box of boxesIn(root)) box.checked = box.value === next;
  },
};

export const listControl = (then?: (root: HTMLElement) => void): Control<string[]> => ({
  read: (root) =>
    boxesIn(root)
      .filter(({ checked }) => checked)
      .map(({ value }) => value),
  show: (root, next = []) => {
    for (const box of boxesIn(root)) box.checked = next.includes(box.value);
    then?.(root);
  },
});
