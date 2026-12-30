import { stickyHeads } from '@odere-pro/ui-components-kit-core';
import { expect, waitFor } from 'storybook/test';
import LayerTables from './LayerTables.svelte';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { settled } from '@odere-pro/ui-components-kit-test-kit/wait.ts';

type Play = { canvasElement: HTMLElement };

const fitted = async (root: HTMLElement) => {
  const scroll = firstOf<HTMLElement>(root, '.ui-table');
  if (!scroll.hasAttribute('data-ui-bound')) stickyHeads.bindStickyHeads(scroll);
  await waitFor(() => expect(scroll).toHaveAttribute('data-fits'));
  return firstOf<HTMLElement>(scroll, 'thead th');
};

const twentieth = (root: HTMLElement) => {
  const row = firstOf<HTMLElement>(root, 'tbody tr:nth-child(20)');
  row.scrollIntoView({ block: 'start', behavior: 'instant' });
  return row;
};

export default {
  title: 'Components/Data/Table/In a layer',
  id: 'components-table-in-a-layer',
  component: LayerTables,
  parameters: { layout: 'fullscreen' },
  tags: ['visual-none'],
};

export const InASideColumn = {
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '1440px';
    const side = firstOf<HTMLElement>(canvasElement, '[data-slot="left"]');
    const head = await fitted(side);
    await expect(getComputedStyle(head).backgroundColor).toBe(tokenRgb('--ui-color-side'));
    const row = twentieth(side);
    await expect(head.getBoundingClientRect().top).toBeCloseTo(side.getBoundingClientRect().top, 0);
    await expect(row.getBoundingClientRect().top).toBeGreaterThanOrEqual(
      Math.floor(head.getBoundingClientRect().bottom),
    );
    firstOf(side, 'caption').scrollIntoView({ block: 'end', behavior: 'instant' });
    await expect(firstOf(side, 'tbody tr').getBoundingClientRect().top).toBeGreaterThanOrEqual(
      Math.floor(head.getBoundingClientRect().bottom),
    );
  },
};

export const InADialog = {
  play: async ({ canvasElement }: Play) => {
    for (const width of [1440, 390]) {
      canvasElement.style.inlineSize = `${String(width)}px`;
      const layer = firstOf<HTMLDialogElement>(canvasElement, 'dialog');
      if (!layer.open) layer.showModal();
      await settled(layer);
      const head = await fitted(layer);
      await expect(getComputedStyle(head).backgroundColor).toBe(tokenRgb('--ui-color-surface'));
      const row = twentieth(layer);
      const edge = layer.getBoundingClientRect().top + layer.clientTop;
      await expect(head.getBoundingClientRect().top).toBeCloseTo(edge, 0);
      await expect(row.getBoundingClientRect().top).toBeGreaterThanOrEqual(
        Math.floor(head.getBoundingClientRect().bottom),
      );
    }
  },
};

export const InADialogWithAClose = {
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '1440px';
    const layer = firstOf<HTMLDialogElement>(canvasElement, 'dialog[data-close-only]');
    if (!layer.open) layer.showModal();
    await settled(layer);
    const head = await fitted(layer);
    twentieth(layer);
    const edge = layer.getBoundingClientRect().top + layer.clientTop;
    await expect(head.getBoundingClientRect().top).toBeCloseTo(edge, 0);
    const close = firstOf<HTMLElement>(layer, '[data-value="dismiss"]').getBoundingClientRect();
    const last = firstOf<HTMLElement>(layer, 'thead th:last-child').getBoundingClientRect();
    await expect(close.top).toBeGreaterThanOrEqual(edge);
    await expect(close.left - last.right).toBeGreaterThanOrEqual(12);
  },
};
