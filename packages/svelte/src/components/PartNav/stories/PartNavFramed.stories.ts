import { frame, partNav } from '@odere-pro/ui-components-kit-core';
import { expect } from 'storybook/test';
import Frame from '../../Frame/Frame.svelte';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { cutOnOneLine, ringInView } from '@odere-pro/ui-components-kit-test-kit/nav-page.ts';
import StoryText from '../../../test/StoryText.svelte';
import PartNav from '../PartNav.svelte';

type Play = { canvasElement: HTMLElement };

const slots = {
  left: { component: PartNav, props: partNav.fixtures.long },
  default: { component: StoryText, props: { paragraphs: ['The first paragraph of the page.'] } },
};
const rows = (canvas: HTMLElement) => [...canvas.querySelectorAll<HTMLElement>('nav li')];
const links = (canvas: HTMLElement) => [...canvas.querySelectorAll<HTMLElement>('nav a')];

export default {
  title: 'Compositions/Navigation/PartNav/In a Frame',
  id: 'components-partnav-in-a-frame',
  component: Frame,
  parameters: { layout: 'fullscreen' },
};

export const Cut = {
  args: { ...frame.fixtures.leftOnly, slots },
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '879px';
    for (const link of links(canvasElement))
      await expect(getComputedStyle(link).whiteSpace).toBe('normal');
    canvasElement.style.inlineSize = '1440px';
    await expect(links(canvasElement)).toHaveLength(12);
    const tops = rows(canvasElement).map((row) => row.getBoundingClientRect().top);
    for (const [i, top] of tops.entries())
      await expect(top).toBeCloseTo((tops[0] ?? 0) + 34 * i, 1);
    for (const link of links(canvasElement)) {
      await cutOnOneLine(link);
      await ringInView(link);
      const counter = firstOf<HTMLElement>(link.closest('li') as HTMLElement, '[aria-hidden]');
      await expect(link.getBoundingClientRect().left - counter.getBoundingClientRect().right).toBe(
        0,
      );
      await expect(getComputedStyle(counter, '::after').content).toBe('" "');
    }
  },
};
