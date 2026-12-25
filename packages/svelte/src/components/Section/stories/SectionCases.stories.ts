import { expect } from 'storybook/test';
import SectionPair from '../../../test/SectionPair.svelte';
import { gapBetween, paragraphs, reflowsAt } from '@odere-pro/ui-components-kit-test-kit/layout.ts';

type Play = { canvasElement: HTMLElement };

const pairGap = async ({ canvasElement }: Play) => {
  const [first, second] = canvasElement.querySelectorAll('section.ui-section');
  if (first === undefined || second === undefined) throw new Error('no pair of Sections');
  await expect(gapBetween(first, second)).toBe(89);
  await expect(getComputedStyle(second).borderTopStyle).toBe('none');
};

export default {
  title: 'Layouts/Section/Cases',
  id: 'layouts-section-cases',
  component: SectionPair,
};

export const Pair = {
  args: { paragraphs },
  play: pairGap,
};

export const Narrow = {
  args: { paragraphs },
  play: async (play: Play) => {
    await reflowsAt(play.canvasElement, 390);
    await pairGap(play);
  },
};
