import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { expect, userEvent } from 'storybook/test';
import { emptyPlaces } from './report.ts';
import MarkdownSlot from './MarkdownSlot.svelte';

type Play = { canvasElement: HTMLElement };

const topOf = (element: Element) => element.getBoundingClientRect().top;
const endOf = (element: Element) => element.getBoundingClientRect().bottom;

export default {
  title: 'Compositions/Markdown/Markdown/Slot',
  id: 'components-markdown-slot',
  component: MarkdownSlot,
};

export const SlotContent = {
  tags: ['visual-narrow'],
  play: async ({ canvasElement }: Play) => {
    const root = firstOf<HTMLElement>(canvasElement, 'article.ui-markdown');
    const slots = [...root.querySelectorAll<HTMLElement>('[data-part="slot"]')];
    const shown = slots.filter((slot) => slot.getClientRects().length > 0);
    await expect(shown).toHaveLength(2);
    await expect(firstOf(root, '[data-part="slot"] > .ui-stat-tiles')).toBeVisible();
    for (const slot of shown) {
      const before = slot.previousElementSibling;
      const after = slot.nextElementSibling;
      if (before) await expect(Math.round(topOf(slot) - endOf(before))).toBe(21);
      if (after?.localName === 'p') await expect(Math.round(topOf(after) - endOf(slot))).toBe(21);
    }
    const action = firstOf<HTMLElement>(root, '[data-part="slot"] > button');
    let clicks = 0;
    action.addEventListener('click', () => (clicks += 1), { once: true });
    await userEvent.click(action);
    await expect(clicks).toBe(1);
    action.blur();
    await expect(root.textContent).not.toMatch(/slot|unknown/);
    await expect(canvasElement.scrollWidth).toBeLessThanOrEqual(canvasElement.clientWidth);
  },
};

export const EmptySlots = {
  tags: ['visual-none'],
  args: { text: emptyPlaces },
  play: async ({ canvasElement }: Play) => {
    const root = firstOf<HTMLElement>(canvasElement, 'article.ui-markdown');
    const title = firstOf(root, 'h1');
    await expect(root.querySelectorAll('[data-part="slot"]')).toHaveLength(2);
    await expect(Math.round(topOf(title) - topOf(root))).toBe(0);
    await expect(Math.round(topOf(firstOf(root, 'h2')) - endOf(title))).toBe(34);
  },
};
