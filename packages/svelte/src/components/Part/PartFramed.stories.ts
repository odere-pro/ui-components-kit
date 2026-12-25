import { expect } from 'storybook/test';
import FramedPart from '../../test/FramedPart.svelte';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { paragraphs } from '@odere-pro/ui-components-kit-test-kit/layout.ts';

type Play = { canvasElement: HTMLElement };

const titleSize = (root: HTMLElement) => getComputedStyle(firstOf(root, '.ui-part h1')).fontSize;

export default {
  title: 'Layouts/Part/In a Frame',
  id: 'layouts-part-in-a-frame',
  component: FramedPart,
  parameters: { layout: 'fullscreen' },
};

export const Wide = {
  args: { paragraphs },
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '1440px';
    await expect(titleSize(canvasElement)).toBe('68px');
  },
};

export const Phone = {
  args: { paragraphs },
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '390px';
    await expect(titleSize(canvasElement)).toBe('42px');
  },
};
