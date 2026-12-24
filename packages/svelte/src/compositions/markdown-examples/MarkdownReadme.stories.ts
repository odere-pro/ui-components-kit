import { expect, userEvent, waitFor, within } from 'storybook/test';
import { keepPage, type Play } from '../shared/story.ts';
import MarkdownReadme from './MarkdownReadme.svelte';

export default {
  title: 'Compositions/Markdown/Examples/README',
  id: 'components-markdown-readme',
  component: MarkdownReadme,
  parameters: { layout: 'fullscreen' },
  beforeEach: keepPage,
};

export const Default = {
  play: async ({ canvasElement }: Play) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('article', { name: 'Order reports' })).toBeVisible();
    await expect(canvas.getAllByRole('heading', { level: 2 })).toHaveLength(4);
    await expect(canvas.getByRole('region', { name: 'Settings' })).toBeVisible();
    await userEvent.click(canvas.getByRole('link', { name: 'Commands' }));
    await waitFor(() =>
      expect(canvas.getByRole('heading', { name: 'Commands' }).parentElement).toHaveFocus(),
    );
  },
};
