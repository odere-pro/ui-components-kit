import { divider } from '@odere-pro/ui-components-kit-core';
import { expect } from 'storybook/test';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import Divider from './Divider.svelte';

type Play = { canvasElement: HTMLElement };

export default {
  title: 'Components/Text/Divider',
  id: 'components-divider',
  component: Divider,
};

export const Default = {
  args: divider.fixtures.default,
  play: async ({ canvasElement }: Play) => {
    const line = firstOf<HTMLElement>(canvasElement, 'hr.ui-divider');
    const box = line.getBoundingClientRect();
    await expect(box.height).toBe(1);
    await expect(box.width).toBe(canvasElement.getBoundingClientRect().width);
    const style = getComputedStyle(line);
    await expect(style.borderTopWidth).toBe('1px');
    await expect(style.borderTopStyle).toBe('solid');
    await expect(style.borderTopColor).toBe(tokenRgb('--ui-color-line'));
    await expect(style.margin).toBe('0px');
  },
};
