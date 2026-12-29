import { expect } from 'storybook/test';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import BadgesInCells from './BadgesInCells.svelte';

type Play = { canvasElement: HTMLElement };

const WIDTH = 320;

const textsOf = (root: HTMLElement): Text[] => {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const texts: Text[] = [];
  while (walker.nextNode()) texts.push(walker.currentNode as Text);
  return texts;
};

const brokenWords = (root: HTMLElement): string[] =>
  textsOf(root).flatMap((text) =>
    [...text.data.matchAll(/\S+/g)]
      .filter(({ 0: word, index }) => {
        const range = document.createRange();
        range.setStart(text, index);
        range.setEnd(text, index + word.length);
        return range.getClientRects().length > 1;
      })
      .map(([word]) => word),
  );

const badges = (canvas: HTMLElement) =>
  ['.ui-badge', '.ui-provenance-badge'].map((selector) => firstOf<HTMLElement>(canvas, selector));

export default {
  title: 'Components/Status/Badge/Cases',
  id: 'components-badge-cases',
  component: BadgesInCells,
};

export const NarrowTable = {
  tags: ['visual-narrow'],
  args: { label: 'Waiting for delivery', agent: 'assistant' },
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = `${String(WIDTH)}px`;
    await document.fonts.ready;
    for (const badge of badges(canvasElement)) await expect(brokenWords(badge)).toEqual([]);
    await expect(canvasElement.scrollWidth).toBeLessThanOrEqual(WIDTH);
  },
};

export const SmallestWidth = {
  tags: ['visual-none'],
  args: {
    label: 'Waiting for delivery to the store in Malmö',
    agent: 'the assistant of the store in Malmö',
  },
  play: async ({ canvasElement }: Play) => {
    await document.fonts.ready;
    for (const badge of badges(canvasElement)) {
      badge.style.inlineSize = 'min-content';
      await expect(brokenWords(badge)).toEqual([]);
    }
  },
};

export const LongWordInATable = {
  tags: ['visual-none'],
  args: { label: 'Donaudampfschifffahrtsgesellschaftskapitaenswitwe', agent: 'a'.repeat(102) },
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = `${String(WIDTH)}px`;
    await document.fonts.ready;
    await expect(canvasElement.scrollWidth).toBeLessThanOrEqual(WIDTH);
    for (const badge of badges(canvasElement)) {
      const cell = badge.closest('td') ?? canvasElement;
      await expect(badge.scrollWidth).toBeLessThanOrEqual(badge.clientWidth);
      await expect(badge.getBoundingClientRect().right).toBeLessThanOrEqual(
        cell.getBoundingClientRect().right,
      );
    }
  },
};
