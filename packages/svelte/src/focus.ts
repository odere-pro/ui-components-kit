export const hasFocus = (part: Element | null | undefined): boolean =>
  part?.contains(part.ownerDocument.activeElement) === true;

export const tell = (root: Element, text: string): void => {
  const status = root.querySelector(':scope > [data-ui-status]');
  if (status) status.textContent = text;
};
