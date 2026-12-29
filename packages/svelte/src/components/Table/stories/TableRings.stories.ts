import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { showsEachRing } from '@odere-pro/ui-components-kit-test-kit/focus-ring.ts';
import EdgeControls from './EdgeControls.svelte';

type Play = { canvasElement: HTMLElement };

const orders = {
  caption: 'Orders to pack',
  head: ['Order', 'Store', 'Next step'],
  rows: [
    ['Order 1042', 'Göteborg', 'Pack order 1042'],
    ['Order 1041', 'Malmö', 'Pack order 1041'],
  ],
};

const showsRingsThenHolds = async (canvas: HTMLElement, last: string) => {
  await showsEachRing(canvas, '.ui-table');
  const control = firstOf<HTMLElement>(canvas, last);
  control.focus();
  control.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' });
};

export default {
  title: 'Components/Data/Table/Controls at the edge',
  id: 'components-table-controls-at-the-edge',
  component: EdgeControls,
};

export const EdgeControl = {
  args: orders,
  play: ({ canvasElement }: Play) => showsRingsThenHolds(canvasElement, 'tbody th > a'),
};

export const EdgeControlCompact = {
  args: { ...orders, compact: true, captionHidden: true },
  play: ({ canvasElement }: Play) =>
    showsRingsThenHolds(canvasElement, 'tbody tr:last-child button'),
};

export const EdgeControlNarrow = {
  args: orders,
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '320px';
    await showsRingsThenHolds(canvasElement, 'tbody td > button');
  },
};
