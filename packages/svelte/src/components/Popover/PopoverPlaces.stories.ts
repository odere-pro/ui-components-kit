import { popover, popoverPanel } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent } from 'storybook/test';
import PopoverPlaces from '../../test/PopoverPlaces.svelte';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { settled } from '@odere-pro/ui-components-kit-test-kit/wait.ts';
import { stopComponentScripts } from '../../test/component-scripts.ts';

type Play = { canvasElement: HTMLElement };

export default {
  title: 'Compositions/Overlays/Popover (popup)/Places',
  id: 'components-popover-places',
  component: PopoverPlaces,
};

export const AtTheEnd = {
  args: popover.fixtures.default,
  play: async ({ canvasElement }: Play) => {
    stopComponentScripts();
    popoverPanel.bindPopovers(canvasElement);
    await document.fonts.load('16px Geist');
    const root = firstOf<HTMLElement>(canvasElement, '[data-place="end"]');
    const trigger = firstOf<HTMLButtonElement>(root, 'button');
    const panel = firstOf<HTMLElement>(root, '[role="dialog"]');
    await userEvent.click(trigger);
    await settled(panel);
    const [box, button] = [panel.getBoundingClientRect(), trigger.getBoundingClientRect()];
    await expect(panel.dataset.side).toBe('above');
    await expect(button.top - box.bottom).toBe(8);
    await expect(box.right).toBeLessThanOrEqual(document.documentElement.offsetWidth - 8);
  },
};
