import { bindEach, bindOnce } from './shared/bind.ts';

const bind = (root: HTMLElement, clears: boolean): (() => void) =>
  bindOnce(root, () => {
    const box = root.querySelector<HTMLInputElement>('input[type="checkbox"]');
    if (!box) return undefined;
    const page = root.ownerDocument;
    const isSome = (): boolean => root.dataset.uiIndeterminate !== undefined;
    const onReset = (event: Event): void => {
      if (event.target === box.form && !event.defaultPrevented) box.indeterminate = isSome();
    };
    page.addEventListener('reset', onReset);
    if (clears || isSome()) box.indeterminate = isSome();
    return () => page.removeEventListener('reset', onReset);
  });

export const bindCheckbox = (root: HTMLElement): (() => void) => bind(root, true);

export const bindCheckboxes = (scope: ParentNode): (() => void) =>
  bindEach(scope, '.ui-checkbox', (root: HTMLElement) => bind(root, false));
