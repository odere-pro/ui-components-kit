export const find = <T extends HTMLElement>(root: ParentNode, selector: string): T => {
  const element = root.querySelector<T>(selector);
  if (element === null) throw new Error(`no ${selector} in the example`);
  return element;
};

export type Control = HTMLInputElement | HTMLSelectElement;

export const controlOf = (root: ParentNode, name: string): Control =>
  find<Control>(root, `:is(.ui-field, .ui-select) [name="${name}"]`);

export const giveTitleFocus = (title: HTMLElement): void => {
  title.tabIndex = -1;
  title.focus();
};
