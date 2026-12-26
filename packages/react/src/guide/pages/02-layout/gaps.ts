const boxOf = (root: HTMLElement, selector: string | undefined): DOMRect => {
  const found = selector === undefined ? null : root.querySelector(selector);
  if (found === null)
    throw new Error(`The example of ${root.dataset.gap ?? ''} has no ${selector ?? 'part'}`);
  return found.getBoundingClientRect();
};

export const paintGap = (root: HTMLElement): void => {
  const band = root.querySelector<HTMLElement>('[data-gap-band]');
  const text = band?.querySelector('span');
  if (!band || !text) return;
  const own = root.getBoundingClientRect();
  const from = boxOf(root, root.dataset.from);
  const to = boxOf(root, root.dataset.to);
  const sideways = root.dataset.sideways !== undefined;
  const size = sideways ? to.left - from.right : to.top - from.bottom;
  const start = sideways ? from.right - own.left : from.bottom - own.top;
  band.style.setProperty(
    sideways ? 'inset-inline-start' : 'inset-block-start',
    `${String(start)}px`,
  );
  band.style.setProperty(sideways ? 'inline-size' : 'block-size', `${String(size)}px`);
  text.textContent = `${String(Math.round(size))} px`;
};

const paintWidth = (band: HTMLElement): void => {
  const text = band.querySelector('span');
  if (text) text.textContent = `${String(Math.round(band.getBoundingClientRect().width))} px`;
};

export const bindGaps = (scope: ParentNode): (() => void) => {
  const roots = [...scope.querySelectorAll<HTMLElement>('[data-gap][data-from]')];
  const widths = [...scope.querySelectorAll<HTMLElement>('[data-gap-width]')];
  let asked = 0;
  const resized = new ResizeObserver(() => {
    cancelAnimationFrame(asked);
    asked = requestAnimationFrame(() => {
      roots.forEach(paintGap);
      widths.forEach(paintWidth);
    });
  });
  [...roots, ...widths].forEach((root) => resized.observe(root));
  return () => {
    cancelAnimationFrame(asked);
    resized.disconnect();
  };
};
