export const hasFocus = (part: Element | null | undefined): boolean =>
  part?.contains(part.ownerDocument.activeElement) === true;

const latest = new WeakMap<Element, symbol>();

export const tell = (root: Element, text: string): void => {
  const status = root.querySelector(':scope > [data-ui-status]');
  if (!status) return;
  const turn = Symbol();
  latest.set(status, turn);
  status.textContent = text;
  requestAnimationFrame(() => {
    const isCleared = status.textContent === '';
    if (latest.get(status) === turn && !isCleared && status.textContent !== text)
      status.textContent = text;
  });
};
