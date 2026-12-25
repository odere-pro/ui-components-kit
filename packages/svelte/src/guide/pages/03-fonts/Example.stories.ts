import { expect } from 'storybook/test';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import ExamplePage from './ExamplePage.svelte';

type Play = { canvasElement: HTMLElement };

const namesTheSizes = async ({ canvasElement }: Play) => {
  const rows = [...canvasElement.querySelectorAll<HTMLElement>('.example-row')];
  await expect(rows.length).toBeGreaterThan(0);
  for (const row of rows) {
    const text = firstOf(row, row.dataset.partOf ?? ':scope > div > *');
    const shown = [...row.querySelectorAll<HTMLElement>('.example-tag > [data-screen]')]
      .filter((size) => size.offsetParent !== null)
      .map((size) => size.textContent?.replace(' ', ''));
    await expect(shown, row.dataset.type).toEqual([getComputedStyle(text).fontSize]);
  }
};

export default {
  title: 'Guide/03 Fonts/Example',
  component: ExamplePage,
  parameters: { layout: 'fullscreen' },
};

export const Page = { play: namesTheSizes };

export const Desktop = {
  tags: ['!dev', 'visual-none'],
  play: async (play: Play) => {
    play.canvasElement.style.inlineSize = '1280px';
    await namesTheSizes(play);
  },
};

export const Phone = {
  tags: ['!dev', 'visual-none'],
  play: async (play: Play) => {
    play.canvasElement.style.inlineSize = 'min(390px, 100%)';
    await namesTheSizes(play);
  },
};
