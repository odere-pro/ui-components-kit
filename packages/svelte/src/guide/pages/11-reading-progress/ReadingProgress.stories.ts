import { scrollspy } from '@odere-pro/ui-components-kit-core';
import { expect, waitFor, within } from 'storybook/test';
import { scrollTo } from '@odere-pro/ui-components-kit-test-kit/nav-page.ts';
import { stopComponentScripts } from '../../../test/component-scripts.ts';
import ReadingProgressPage from './ReadingProgressPage.svelte';
import { bindProgressPage } from './progress.ts';

type Play = { canvasElement: HTMLElement };

export default {
  title: 'Guide/11 Reading progress',
  component: ReadingProgressPage,
  parameters: { layout: 'fullscreen', a11y: { options: { iframes: false } } },
};

export const Page = {};

export const ThePartListFollowsThePage = {
  tags: ['!dev', 'visual-none'],
  play: async ({ canvasElement }: Play) => {
    stopComponentScripts();
    const stops = [scrollspy.bindPageScrollspy(window), bindProgressPage(canvasElement)];
    const list = within(within(canvasElement).getByRole('navigation', { name: 'Parts, example' }));
    const phone = list.getByRole('link', { name: 'On a phone' });
    await expect(phone).not.toHaveAttribute('aria-current');
    await expect(phone).toHaveAttribute('href', '#phone');
    await expect(canvasElement.querySelector('#phone')).not.toBeNull();
    await scrollTo('phone');
    await waitFor(() => expect(phone).toHaveAttribute('aria-current', 'location'));
    await expect(list.getAllByRole('link').filter((link) => link.ariaCurrent)).toEqual([phone]);
    stops.forEach((stop) => stop());
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
  },
};
