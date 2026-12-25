import { copy, scrollspy } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { currentHrefs, leaveTheTarget } from '@odere-pro/ui-components-kit-test-kit/nav-page.ts';
import { keepPage, startExample, type Play } from '../shared/story.ts';
import MarkdownArticle from './MarkdownArticle.svelte';

export default {
  title: 'Compositions/Markdown/Examples/Article with a Toc',
  id: 'components-markdown-article',
  component: MarkdownArticle,
  parameters: { layout: 'fullscreen' },
  beforeEach: keepPage,
};

export const Default = {
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '1440px';
    await startExample(
      canvasElement,
      () => scrollspy.bindPageScrollspy(window),
      (root) => copy.bindCopyButtons(root, navigator.clipboard),
    );
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('button', { name: 'Copy Send the report' })).toBeVisible();
    const toc = canvas.getByRole('navigation', { name: 'On this page' });
    await userEvent.click(within(toc).getByRole('link', { name: 'Check the orders' }));
    await waitFor(() => expect(currentHrefs(toc)).toEqual(['#check-the-orders']));
    await waitFor(() =>
      expect(canvas.getByRole('heading', { name: 'Check the orders' }).parentElement).toHaveFocus(),
    );
    await expect(canvas.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    await leaveTheTarget();
    canvasElement.style.removeProperty('inline-size');
  },
};
