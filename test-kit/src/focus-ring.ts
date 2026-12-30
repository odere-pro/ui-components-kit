import { expect, userEvent } from 'storybook/test';
import { firstOf, tokenRgb } from './computed.ts';
import { nextFrame } from './wait.ts';

const PART_OF_A_PIXEL = 0.5;

const ringOf = (control: Element): DOMRect => {
  const { outlineStyle, outlineWidth, outlineOffset } = getComputedStyle(control);
  if (outlineStyle === 'none') throw new Error(`no ring on "${control.textContent.trim()}"`);
  const room = Number.parseFloat(outlineWidth) + Number.parseFloat(outlineOffset);
  const { x, y, width, height } = control.getBoundingClientRect();
  return new DOMRect(x - room, y - room, width + 2 * room, height + 2 * room);
};

const shownPartOf = (box: Element): DOMRect => {
  const { x, y } = box.getBoundingClientRect();
  return new DOMRect(x + box.clientLeft, y + box.clientTop, box.clientWidth, box.clientHeight);
};

export const cutSides = (control: Element): string[] => {
  const ring = ringOf(control);
  const cut = new Set<string>();
  for (let box = control.parentElement; box !== null; box = box.parentElement) {
    if (box === document.body) break;
    if (getComputedStyle(box).overflowX === 'visible') continue;
    const shown = shownPartOf(box);
    if (ring.left < shown.left - PART_OF_A_PIXEL) cut.add('left');
    if (ring.right > shown.right + PART_OF_A_PIXEL) cut.add('right');
    if (ring.top < shown.top - PART_OF_A_PIXEL) cut.add('top');
    if (ring.bottom > shown.bottom + PART_OF_A_PIXEL) cut.add('bottom');
  }
  return [...cut];
};

export const showsRing = async (control: HTMLElement): Promise<void> => {
  control.focus();
  await expect(control).toHaveFocus();
  const { outlineStyle, outlineWidth, outlineOffset, outlineColor } = getComputedStyle(control);
  await expect([outlineStyle, outlineWidth, outlineOffset]).toEqual(['solid', '2px', '2px']);
  await expect(outlineColor).toBe(tokenRgb('--ui-color-focus'));
  await expect(cutSides(control)).toEqual([]);
  control.blur();
};

export const showsEachRing = async (root: HTMLElement, selector: string): Promise<void> => {
  const box = firstOf<HTMLElement>(root, selector);
  const content = firstOf<HTMLElement>(box, ':scope > *');
  const next = document.createElement('div');
  box.after(next);
  const places = (): number[] => {
    const { left, top, width } = content.getBoundingClientRect();
    return [left + box.scrollLeft, top, width, next.getBoundingClientRect().top].map(Math.round);
  };
  try {
    await nextFrame();
    await nextFrame();
    if (box.tabIndex >= 0) {
      await userEvent.tab();
      await expect(box).toHaveFocus();
    }
    const before = places();
    const cut: string[] = [];
    for (const control of box.querySelectorAll('a[href], button')) {
      await userEvent.tab();
      await expect(control).toHaveFocus();
      control.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' });
      const sides = cutSides(control);
      if (sides.length > 0) cut.push(`${control.textContent.trim()}: ${sides.join(', ')}`);
      await expect(places()).toEqual(before);
    }
    await expect(cut).toEqual([]);
  } finally {
    next.remove();
  }
};
