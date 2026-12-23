import type { Locator } from 'playwright';

export const START = 48;
export const RING = 4;
const ASIDE = 'data-guide-aside';
const EFFECTS = ['filter', 'backdrop-filter', 'mask', 'mix-blend-mode', 'will-change', 'opacity'];
const NO_EFFECTS = EFFECTS.map((name) => `${name}: initial !important;`).join(' ');
export const HIDE_ASIDE = `:is([${ASIDE}], [${ASIDE}] *) { visibility: hidden !important; ${NO_EFFECTS} }`;
const WIDTH = 1440;
const MIN_HEIGHT = 900;

const toStart = (element: Element, [start, aside]: [number, string]) => {
  window.scrollTo(0, 0);
  for (let part = element; part !== document.body && part.parentElement; part = part.parentElement)
    for (const other of part.parentElement.children)
      if (other !== part) other.setAttribute(aside, '');
  const page = document.body.style;
  page.position = 'relative';
  page.left = '0';
  page.top = '0';
  const { left, top, width } = element.getBoundingClientRect();
  const inline = Math.max(0, Math.min(start, window.innerWidth - width));
  page.left = `${String(inline - left)}px`;
  page.top = `${String(start - top)}px`;
};

const toOrigin = (_: Element, aside: string) => {
  for (const other of document.querySelectorAll(`[${aside}]`)) other.removeAttribute(aside);
  for (const name of ['position', 'left', 'top']) document.body.style.removeProperty(name);
};

const stopEndless = () => {
  for (const animation of document.getAnimations())
    if (animation.effect?.getComputedTiming().endTime === Infinity) animation.cancel();
};

export const imageOf = async (locator: Locator, margin: number) => {
  const page = locator.page();
  const height = await locator.evaluate((element) => element.getBoundingClientRect().height);
  const window = Math.max(MIN_HEIGHT, Math.ceil(height) + START * 2);
  await page.setViewportSize({ width: WIDTH, height: window });
  await locator.evaluate(stopEndless);
  await locator.evaluate(toStart, [START, ASIDE] as [number, string]);
  try {
    const box = await locator.boundingBox();
    if (box === null) throw new Error('guide: a specimen has no box');
    const size = (length: number) => Math.round(length) + margin * 2;
    const [x, y] = [box.x - margin, box.y - margin];
    return await page.screenshot({
      ...{ animations: 'disabled', caret: 'hide' },
      clip: { x, y, width: size(box.width), height: size(box.height) },
    });
  } finally {
    await locator.evaluate(toOrigin, ASIDE);
  }
};
