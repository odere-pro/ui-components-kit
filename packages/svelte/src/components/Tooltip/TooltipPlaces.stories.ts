import { tooltip, tooltipHint } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent } from 'storybook/test';
import TooltipPlaces from '../../test/TooltipPlaces.svelte';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { stopComponentScripts } from '../../test/component-scripts.ts';

type Play = { canvasElement: HTMLElement };

export default {
  title: 'Components/Overlays/Tooltip/Places',
  id: 'components-tooltip-places',
  component: TooltipPlaces,
};

export const AtTheEnd = {
  args: tooltip.fixtures.long,
  play: async ({ canvasElement }: Play) => {
    stopComponentScripts();
    tooltipHint.bindTooltips(canvasElement);
    await document.fonts.load('13px Geist');
    const root = firstOf<HTMLElement>(canvasElement, '[data-place="end"]');
    const control = firstOf<HTMLButtonElement>(root, 'button');
    const hint = firstOf<HTMLElement>(root, '[role="tooltip"]');
    await userEvent.hover(control);
    const [box, button] = [hint.getBoundingClientRect(), control.getBoundingClientRect()];
    await expect(hint.dataset.side).toBe('above');
    await expect(button.top - box.bottom).toBe(8);
    await expect(box.right).toBeLessThanOrEqual(document.documentElement.offsetWidth - 8);
    await expect(document.elementFromPoint(button.left + 5, box.bottom + 4)).toBe(hint);
  },
};
