import { expect } from 'storybook/test';
import OwnWidths from '../../test/OwnWidths.svelte';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';

type Play = { canvasElement: HTMLElement };

const SMALL = '.ui-badge, .ui-agent-state, .ui-provenance-badge';

const keepTheirWidth = async (holder: HTMLElement) => {
  const parts = [...holder.querySelectorAll(SMALL)];
  await expect(parts).toHaveLength(3);
  for (const part of parts) await expect(part.getBoundingClientRect().width).toBeLessThan(160);
};

export default {
  title: 'Compositions/Content/Card/Cases',
  id: 'components-card-cases',
  component: OwnWidths,
};

export const KeepTheirWidth = {
  play: async ({ canvasElement }: Play) => {
    await keepTheirWidth(firstOf(canvasElement, '.ui-card'));
    const dialog = firstOf<HTMLDialogElement>(canvasElement, '.ui-dialog');
    dialog.showModal();
    await keepTheirWidth(dialog);
    dialog.close();
  },
};
