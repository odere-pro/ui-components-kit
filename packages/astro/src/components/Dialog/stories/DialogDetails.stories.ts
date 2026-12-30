import { expect, userEvent } from 'storybook/test';
import DialogDetails from './DialogDetails.astro';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { settled } from '@odere-pro/ui-components-kit-test-kit/wait.ts';
import { dialogOpening } from '@odere-pro/ui-components-kit-core';
import { stopComponentScripts } from '../../../test/component-scripts.ts';

type Play = { canvasElement: HTMLElement };

export default {
  title: 'Compositions/Overlays/Dialog (modal)/With details',
  id: 'components-dialog-details',
  component: DialogDetails,
};

export const Details = {
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.minBlockSize = '868px';
    stopComponentScripts();
    dialogOpening.bindDialogs(canvasElement);
    const root = firstOf<HTMLDialogElement>(canvasElement, 'dialog');
    const opener = firstOf<HTMLButtonElement>(canvasElement, ':scope .ui-button:not(dialog *)');
    for (const way of ['button', 'Escape']) {
      await userEvent.click(opener);
      await expect(root.open).toBe(true);
      if (way === 'button') await userEvent.click(firstOf(root, '[data-value="dismiss"]'));
      else root.dispatchEvent(new Event('cancel', { cancelable: true }));
      await expect(root.open).toBe(false);
      await expect(opener).toHaveFocus();
      await new Promise((next) => requestAnimationFrame(next));
    }
    await userEvent.click(opener);
    await expect(root.open).toBe(true);
    await settled(root);
    await expect(root.scrollWidth).toBe(root.clientWidth);
  },
};
