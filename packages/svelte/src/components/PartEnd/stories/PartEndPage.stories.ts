import { scrollspy } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { gapBetween, longText } from '@odere-pro/ui-components-kit-test-kit/layout.ts';
import { currentHrefs, leaveTheTarget } from '@odere-pro/ui-components-kit-test-kit/nav-page.ts';
import PartEndPage from './PartEndPage.svelte';

type Play = { canvasElement: HTMLElement };

const partOf = (canvas: HTMLElement, id: string) => firstOf<HTMLElement>(canvas, `#${id}`);

export default {
  title: 'Compositions/Navigation/PartEnd/In a page',
  id: 'components-partend-in-a-page',
  component: PartEndPage,
};

export const InAPage = {
  tags: ['visual-none'],
  args: { paragraphs: Array.from({ length: 6 }, () => longText) },
  play: async ({ canvasElement }: Play) => {
    const canvas = within(canvasElement);
    const first = partOf(canvasElement, 'start');
    await expect(
      gapBetween(firstOf(first, '.ui-section:last-of-type'), firstOf(first, '.ui-part-end')),
    ).toBe(55);
    const stop = scrollspy.bindPageScrollspy(window);
    try {
      canvas.getByRole('link', { name: 'Next: Set up' }).focus();
      await userEvent.keyboard('{Enter}');
      await waitFor(() => expect(partOf(canvasElement, 'set-up')).toHaveFocus());
      const parts = canvas.getByRole('navigation', { name: 'Parts' });
      await waitFor(() => expect(currentHrefs(parts)).toEqual(['#set-up']));
      await expect(firstOf(canvasElement, '[data-toc="2"]')).toBeVisible();
      await expect(firstOf(canvasElement, '[data-toc="1"]')).not.toBeVisible();
    } finally {
      await leaveTheTarget();
      stop();
    }
  },
};
