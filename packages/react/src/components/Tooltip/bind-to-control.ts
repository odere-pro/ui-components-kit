import { tooltipHint } from '@odere-pro/ui-components-kit-core';

const ATTRIBUTE = 'aria-describedby';

const write = (control: Element, ids: readonly string[]): void => {
  if (ids.length === 0) control.removeAttribute(ATTRIBUTE);
  else control.setAttribute(ATTRIBUTE, ids.join(' '));
};

export const bindToControl = (root: HTMLElement): (() => void) => {
  const id = root.querySelector(':scope > [role="tooltip"]')?.id ?? '';
  const described = () => root.querySelector(`[${ATTRIBUTE}~="${id}"]`);
  const othersOf = (control: Element) =>
    (control.getAttribute(ATTRIBUTE) ?? '').split(/\s+/).filter((one) => one !== '' && one !== id);
  let unbind = tooltipHint.bindTooltip(root);
  let control = described();
  const stop = (): void => {
    const others = control && othersOf(control);
    unbind();
    if (control && others) write(control, others);
  };
  const observer = new MutationObserver(() => {
    if (described()) return;
    if (control && root.contains(control)) return write(control, [...othersOf(control), id]);
    stop();
    unbind = tooltipHint.bindTooltip(root);
    control = described();
  });
  observer.observe(root, { childList: true, subtree: true, attributeFilter: [ATTRIBUTE] });
  return () => {
    observer.disconnect();
    stop();
  };
};
