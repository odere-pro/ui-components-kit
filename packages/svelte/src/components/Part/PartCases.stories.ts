import { expect, userEvent, waitFor } from 'storybook/test';
import PartPair from '../../test/PartPair.svelte';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { gapBetween, paragraphs, reflowsAt } from '@odere-pro/ui-components-kit-test-kit/layout.ts';

type Play = { canvasElement: HTMLElement };

const divider = async ({ canvasElement }: Play) => {
  const [first, second] = canvasElement.querySelectorAll<HTMLElement>('section.ui-part');
  if (first === undefined || second === undefined) throw new Error('no pair of Parts');
  const style = getComputedStyle(second);
  await expect(style.borderTopStyle).toBe('solid');
  await expect(style.borderTopWidth).toBe('1px');
  await expect(style.borderTopColor).toBe(tokenRgb('--ui-color-line'));
  await expect(getComputedStyle(first).borderTopStyle).toBe('none');
  await expect(gapBetween(first, second)).toBe(89);
  const header = second.querySelector('header');
  if (header === null) throw new Error('no head');
  await expect(
    Math.round(header.getBoundingClientRect().top - second.getBoundingClientRect().top),
  ).toBe(56);
};

export default {
  title: 'Layouts/Part/Cases',
  id: 'layouts-part-cases',
  component: PartPair,
};

export const Pair = {
  args: { paragraphs },
  play: async (play: Play) => {
    play.canvasElement.style.inlineSize = '1000px';
    await divider(play);
  },
};

export const Narrow = {
  args: { paragraphs },
  play: async (play: Play) => {
    await reflowsAt(play.canvasElement, 390);
    await divider(play);
  },
};

export const FocusFromALink = {
  tags: ['visual-none'],
  args: { paragraphs },
  play: async ({ canvasElement }: Play) => {
    const part = firstOf<HTMLElement>(canvasElement, 'section.ui-part + section.ui-part');
    const link = document.createElement('a');
    link.href = `#${part.id}`;
    link.textContent = 'Go';
    canvasElement.prepend(link);
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(part).toHaveFocus());
    await expect(getComputedStyle(part).outlineStyle).toBe('none');
    await expect(getComputedStyle(firstOf(part, 'h1, h2')).outlineWidth).toBe('2px');
    link.remove();
  },
};
