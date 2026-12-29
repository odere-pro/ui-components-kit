import { frame, toc } from '@odere-pro/ui-components-kit-core';
import { expect } from 'storybook/test';
import Frame from '../../Frame/Frame.svelte';
import {
  cutOnOneLine,
  onOneLine,
  ringInView,
} from '@odere-pro/ui-components-kit-test-kit/nav-page.ts';
import StoryList from '../../../test/StoryList.svelte';
import StoryText from '../../../test/StoryText.svelte';
import Toc from '../Toc.svelte';

type Play = { canvasElement: HTMLElement };

const slots = {
  left: { component: StoryList, props: { items: ['Start', 'Use'] } },
  default: { component: StoryText, props: { paragraphs: ['The first paragraph of the page.'] } },
  right: { component: Toc, props: toc.fixtures.long },
};
const rows = (canvas: HTMLElement) => [...canvas.querySelectorAll<HTMLElement>('nav li')];
const links = (canvas: HTMLElement) => [...canvas.querySelectorAll<HTMLElement>('nav a')];

export default {
  title: 'Compositions/Navigation/Toc/In a Frame',
  id: 'components-toc-in-a-frame',
  component: Frame,
  parameters: { layout: 'fullscreen' },
};

export const Cut = {
  args: { ...frame.fixtures.default, slots },
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '879px';
    for (const link of links(canvasElement))
      await expect(getComputedStyle(link).whiteSpace).toBe('normal');
    canvasElement.style.inlineSize = '1440px';
    await expect(links(canvasElement)).toHaveLength(12);
    for (const link of links(canvasElement)) await onOneLine(link);
    canvasElement.style.setProperty('--ui-side-right', '0');
    for (const row of rows(canvasElement))
      await expect(row.getBoundingClientRect().height).toBe(34);
    for (const link of links(canvasElement)) {
      await cutOnOneLine(link);
      await ringInView(link);
    }
  },
};
