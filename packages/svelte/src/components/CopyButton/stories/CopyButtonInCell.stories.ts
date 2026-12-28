import { copyButton } from '@odere-pro/ui-components-kit-core';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { expect, userEvent } from 'storybook/test';
import CopyButtonInCell from './CopyButtonInCell.svelte';
import { bound, button, live, refusing, underTheBlock } from './copy-checks.ts';

type Play = { canvasElement: HTMLElement };

export default {
  title: 'Components/Actions/CopyButton/In a Table',
  id: 'components-copybutton-in-a-table',
  component: CopyButtonInCell,
};

export const InCell = {
  args: { texts: { ...copyButton.fixtures.default, labelHidden: true } },
  play: async ({ canvasElement }: Play) => {
    await bound(canvasElement, refusing);
    const { width, height } = button(canvasElement).getBoundingClientRect();
    await expect([width, height]).toEqual([34, 34]);
    await expect(button(canvasElement)).toHaveAccessibleName('Copy');
    const label = firstOf<HTMLElement>(canvasElement, '[data-ui-copy-label]');
    await expect(label.getBoundingClientRect().width).toBe(1);
    await userEvent.click(button(canvasElement));
    await expect(live(canvasElement).textContent).toBe('Error: Select the text');
    await expect(label.getBoundingClientRect().width).toBeGreaterThan(100);
    await underTheBlock(canvasElement);
  },
};
