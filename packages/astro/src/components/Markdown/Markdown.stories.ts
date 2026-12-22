import { figure, markdown } from '@odere-pro/core';
import { expect } from 'storybook/test';
import Markdown from './Markdown.astro';
import { firstOf, tokenRgb } from '@odere-pro/test-kit/computed.ts';

type Play = { canvasElement: HTMLElement };

const fixtures = markdown.fixtures;
const styleOf = (root: HTMLElement, selector: string) =>
  getComputedStyle(firstOf<HTMLElement>(root, selector));
const boxOf = (root: HTMLElement, selector: string) =>
  firstOf<HTMLElement>(root, selector).getBoundingClientRect();
const gapBefore = (element: HTMLElement) => {
  let before = element.previousElementSibling;
  while (before?.tagName === 'SCRIPT') before = before.previousElementSibling;
  return element.getBoundingClientRect().top - (before?.getBoundingClientRect().bottom ?? 0);
};

export default {
  title: 'Components/Markdown',
  component: Markdown,
};

export const Default = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    const text = styleOf(canvasElement, '.ui-markdown > p');
    await expect(text.fontSize).toBe('16px');
    await expect(text.lineHeight).toBe('26px');
    await expect(text.maxWidth).toBe('672px');
    await expect(text.marginTop).toBe('0px');
    await expect(text.marginBottom).toBe('0px');
  },
};

export const Elements = {
  tags: ['visual-narrow', 'visual-print'],
  args: fixtures.elements,
  play: async ({ canvasElement }: Play) => {
    const headings = [...canvasElement.querySelectorAll<HTMLElement>('h2')];
    await expect(headings.length).toBe(3);
    for (const heading of headings) await expect(gapBefore(heading)).toBe(89);
    await expect(gapBefore(firstOf(canvasElement, 'h1 + p'))).toBe(21);
    await expect(gapBefore(firstOf(canvasElement, 'h3'))).toBe(55);
    await expect(gapBefore(firstOf(canvasElement, '.ui-callout'))).toBe(21);
    for (const block of ['blockquote', '.ui-callout']) {
      const style = styleOf(canvasElement, block);
      await expect(style.borderLeftWidth).toBe('1px');
      await expect(style.borderLeftColor).toBe(tokenRgb('--ui-color-subtle'));
    }
    const done = styleOf(canvasElement, '[data-task="done"] > span');
    await expect(done.backgroundColor).toBe(tokenRgb('--ui-color-text'));
    await expect(done.width).toBe('16px');
    const open = styleOf(canvasElement, '[data-task="open"] > span');
    await expect(open.borderTopColor).toBe(tokenRgb('--ui-color-subtle'));
    await expect(firstOf(canvasElement, '.ui-table')).toHaveAccessibleName('Tables and code');
    await expect(boxOf(canvasElement, 'caption').height).toBe(0);
    await expect(boxOf(canvasElement, 'thead th').height).toBe(30);
    await expect(firstOf(canvasElement, '.ui-callout')).toHaveAccessibleName('Warning');
    for (const link of canvasElement.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'))
      await expect(document.getElementById(link.hash.slice(1)), link.hash).not.toBeNull();
    canvasElement.style.inlineSize = '320px';
    await expect(canvasElement.scrollWidth).toBeLessThanOrEqual(320);
    canvasElement.style.removeProperty('inline-size');
  },
};

export const OmitTitle = {
  args: fixtures.omitTitle,
  play: async ({ canvasElement }: Play) => {
    await expect(canvasElement.querySelector('h1')).toBeNull();
    await expect(styleOf(canvasElement, 'p').marginTop).toBe('0px');
  },
};

const small = figure.fixtures.default.src ?? '';
const noSize = small.replace("width='160' height='80'", "viewBox='0 0 160 80'");
const task = (checked: boolean, text: string) => ({
  checked,
  children: [{ type: 'plain', children: [{ type: 'text', text }] }],
});

export const PicturesAndTasks = {
  args: {
    texts: fixtures.default.texts,
    tree: {
      title: '',
      frontMatter: '',
      headings: [],
      notes: [],
      children: [
        { type: 'figure', src: small, alt: 'A small drawing', caption: 'A caption' },
        { type: 'figure', src: noSize, alt: 'A drawing with no size', caption: '' },
        {
          type: 'list',
          ordered: true,
          start: 9,
          spread: false,
          items: [task(true, 'Write the spec'), task(false, 'Ask the owner')],
        },
      ],
    },
  },
  play: async ({ canvasElement }: Play) => {
    const [first, second] = [...canvasElement.querySelectorAll('img')].map(
      (picture) => picture.getBoundingClientRect().width,
    );
    await expect(first).toBe(162);
    await expect(second).toBe(boxOf(canvasElement, '.ui-markdown').width);
    await expect(styleOf(canvasElement, 'ol > li').listStyleType).toBe('decimal');
  },
};

export const InPart = {
  args: fixtures.inPart,
  play: async ({ canvasElement }: Play) => {
    await expect(firstOf<HTMLElement>(canvasElement, '.ui-markdown').dataset.part).toBe('1');
    await expect(canvasElement.querySelectorAll('h2[data-section]').length).toBe(2);
  },
};
