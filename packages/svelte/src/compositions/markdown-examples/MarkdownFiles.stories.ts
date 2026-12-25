import { expect } from 'storybook/test';
import MarkdownFile from '../../test/MarkdownFile.svelte';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';

type Play = { canvasElement: HTMLElement };

const page = (root: HTMLElement) => firstOf<HTMLElement>(root, 'main article');

const drawn = async (root: HTMLElement, counts: Readonly<Record<string, number>>) => {
  for (const [selector, count] of Object.entries(counts))
    await expect(page(root).querySelectorAll(selector), selector).toHaveLength(count);
};

const pictureLoads = async (root: HTMLElement) => {
  const picture = firstOf<HTMLImageElement>(root, 'main .ui-figure > img');
  await picture.decode();
  await expect(picture.naturalWidth).toBe(1000);
};

export default {
  title: 'Compositions/Markdown/Examples/Files',
  id: 'components-markdown-files',
  component: MarkdownFile,
};

export const Simple = {
  args: { file: 'simple' },
  play: async ({ canvasElement }: Play) => {
    await drawn(canvasElement, { h1: 1, 'ul > li': 3, '.ui-link': 1, code: 1 });
    await expect(canvasElement.querySelector('.ui-toc')).toBeNull();
  },
};

export const Medium = {
  args: { file: 'medium' },
  play: async ({ canvasElement }: Play) => {
    await drawn(canvasElement, {
      h2: 3,
      '[data-task]': 3,
      '.ui-callout': 1,
      '.ui-table': 1,
      '.ui-copy-button': 1,
    });
    await pictureLoads(canvasElement);
  },
};

export const Complex = {
  args: { file: 'complex' },
  tags: ['visual-narrow', 'visual-print'],
  play: async ({ canvasElement }: Play) => {
    await drawn(canvasElement, {
      h1: 1,
      h2: 4,
      '.ui-callout': 4,
      '.ui-table': 1,
      '.ui-copy-button': 3,
      '[role="group"][aria-label="Footnotes"] > ol > li': 2,
      'a[href^="javascript:"]': 0,
    });
    await expect(page(canvasElement).textContent).not.toContain('alert');
    await expect(page(canvasElement).textContent).not.toContain('A comment of the writer');
    await expect(page(canvasElement).textContent).toContain('<your-name>');
    await pictureLoads(canvasElement);
  },
};
