export const find = <T extends HTMLElement>(root: ParentNode, selector: string): T => {
  const element = root.querySelector<T>(selector);
  if (element === null) throw new Error(`no ${selector} in the example`);
  return element;
};

export const giveTitleFocus = (title: HTMLElement): void => {
  title.tabIndex = -1;
  title.focus();
};
