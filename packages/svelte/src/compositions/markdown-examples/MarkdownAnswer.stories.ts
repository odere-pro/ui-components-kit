import { copy } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { keepPage, startExample, type Play } from '../shared/story.ts';
import MarkdownAnswer from './MarkdownAnswer.svelte';

export default {
  title: 'Compositions/Markdown/Examples/Agent answer',
  id: 'components-markdown-answer',
  component: MarkdownAnswer,
  parameters: { layout: 'fullscreen' },
  beforeEach: keepPage,
};

export const Default = {
  play: async ({ canvasElement }: Play) => {
    const copied: string[] = [];
    const writer = {
      writeText: (text: string) => {
        copied.push(text);
        return Promise.resolve();
      },
    };
    await startExample(canvasElement, (root) =>
      copy.bindCopyButtons(root, writer, { resetMs: 60_000 }),
    );
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('region', { name: 'The rows' })).toBeVisible();
    const sizes = canvas
      .getAllByRole('heading')
      .map((heading) => [heading.tagName, getComputedStyle(heading).fontSize]);
    await expect(sizes.slice(-3)).toEqual([
      ['H2', '42px'],
      ['H3', '26px'],
      ['H3', '26px'],
    ]);
    await userEvent.click(canvas.getByRole('button', { name: 'Copy The change' }));
    await waitFor(() => expect(copied).toHaveLength(1));
    await expect(copied[0]).toContain('+  .filter((order) => order.store !== undefined)');
  },
};
