import { stickyHeads } from '@odere-pro/ui-components-kit-core';
import { expect, waitFor } from 'storybook/test';
import FramedTable from './FramedTable.svelte';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';

type Play = { canvasElement: HTMLElement };

const boxOf = (root: HTMLElement, selector: string) =>
  firstOf<HTMLElement>(root, selector).getBoundingClientRect();

export default {
  title: 'Components/Data/Table/In a Frame',
  id: 'components-table-in-a-frame',
  component: FramedTable,
  parameters: { layout: 'fullscreen' },
  tags: ['visual-none'],
};

export const UnderTheTopBar = {
  play: async ({ canvasElement }: Play) => {
    const scroll = firstOf<HTMLElement>(canvasElement, '.ui-table');
    if (!scroll.hasAttribute('data-ui-bound')) stickyHeads.bindStickyHeads(canvasElement);
    for (const width of [1440, 1000, 390]) {
      canvasElement.style.inlineSize = `${String(width)}px`;
      await waitFor(() => expect(scroll).toHaveAttribute('data-fits'));
      const row = firstOf<HTMLElement>(canvasElement, 'tbody tr:nth-child(20)');
      row.scrollIntoView({ block: 'start', behavior: 'instant' });
      await expect(boxOf(canvasElement, '[data-slot="top"]').bottom).toBe(55);
      await expect(boxOf(canvasElement, 'thead th').top).toBe(55);
      await expect(row.getBoundingClientRect().top).toBeGreaterThanOrEqual(85);
      scroll.setAttribute('data-wrap-head', '');
      row.scrollIntoView({ block: 'start', behavior: 'instant' });
      await expect(row.getBoundingClientRect().top).toBeGreaterThanOrEqual(127);
      scroll.removeAttribute('data-wrap-head');
    }
    firstOf<HTMLElement>(canvasElement, 'tfoot').scrollIntoView({ behavior: 'instant' });
    await expect(boxOf(canvasElement, 'tfoot').top).toBeGreaterThanOrEqual(85);
  },
};
