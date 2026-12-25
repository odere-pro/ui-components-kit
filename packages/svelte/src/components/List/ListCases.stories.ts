import { expect } from 'storybook/test';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import ListWithSlot from '../../test/ListWithSlot.svelte';

type Play = { canvasElement: HTMLElement };

const boxOf = (element: Element) => element.getBoundingClientRect();

export default {
  title: 'Components/Text/List/Items with content',
  id: 'components-list-cases',
  component: ListWithSlot,
};

export const ItemsContent = {
  play: async ({ canvasElement }: Play) => {
    const root = firstOf<HTMLElement>(canvasElement, 'ol.ui-list');
    await expect(root.querySelectorAll(':scope > li')).toHaveLength(3);
    await expect(firstOf(root, 'li > .ui-link')).toHaveTextContent('report of the orders');
    const [first, second] = [...root.querySelectorAll(':scope > li:last-child > p')];
    if (!first || !second) throw new Error('the item has no 2 paragraphs');
    await expect(boxOf(second).top - boxOf(first).bottom).toBe(8);
    const inner = firstOf(root, 'li > ol.ui-list');
    await expect(boxOf(inner).left - boxOf(root).left).toBe(34);
  },
};

export const InSmallText = {
  tags: ['visual-none'],
  play: async ({ canvasElement }: Play) => {
    const small = firstOf<HTMLElement>(canvasElement, '[data-small]');
    const list = getComputedStyle(firstOf(small, '.ui-list'));
    await expect(list.fontSize).toBe('13px');
    await expect(list.color).toBe(tokenRgb('--ui-color-muted'));
    const task = boxOf(firstOf(small, '[data-task]'));
    const box = boxOf(firstOf(small, 'span[aria-hidden]'));
    await expect(box.top + box.height / 2).toBe(task.top + task.height / 2);
  },
};
