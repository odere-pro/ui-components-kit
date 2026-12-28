import { figure, markdown } from '@odere-pro/ui-components-kit-core';
import { expect } from 'storybook/test';
import Markdown from '../Markdown.svelte';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { longText, takesTextWidth } from '@odere-pro/ui-components-kit-test-kit/layout.ts';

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
  title: 'Compositions/Markdown/Markdown',
  id: 'components-markdown',
  component: Markdown,
};

export const Default = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    const text = styleOf(canvasElement, '.ui-markdown > p');
    await expect(text.fontSize).toBe('16px');
    await expect(text.lineHeight).toBe('26px');
    await expect(text.maxWidth).toBe('100%');
    await expect(text.marginTop).toBe('0px');
    await expect(text.marginBottom).toBe('0px');
  },
};

export const OmitTitle = {
  args: fixtures.omitTitle,
  play: async ({ canvasElement }: Play) => {
    await expect(canvasElement.querySelector('h1')).toBeNull();
    await expect(styleOf(canvasElement, 'p').marginTop).toBe('0px');
  },
};

export const TaskBox = {
  tags: ['visual-none'],
  args: { ...fixtures.default, text: '- [ ] A\n\nText.\n\n1. [ ] B' },
  play: async ({ canvasElement }: Play) => {
    for (const task of canvasElement.querySelectorAll('[data-task]')) {
      const range = document.createRange();
      range.selectNodeContents(task);
      range.setStartAfter(firstOf(task, '.ui-visually-hidden'));
      const box = firstOf(task, 'span[aria-hidden]').getBoundingClientRect();
      await expect(Math.round(range.getBoundingClientRect().left - box.right)).toBe(8);
    }
    const start = firstOf(canvasElement, 'p').getBoundingClientRect().left;
    const first = firstOf(canvasElement, 'ul [data-task] > span').getBoundingClientRect().left;
    await expect(first).toBe(start);
  },
};

export const UnderTitle = {
  args: fixtures.underTitle,
  play: async ({ canvasElement }: Play) => {
    await expect(canvasElement.querySelector('h1')).toBeNull();
    await expect(firstOf(canvasElement, '.ui-markdown > h2')).toHaveTextContent('Answer');
    await expect(firstOf(canvasElement, '.ui-section > h3')).toHaveTextContent('Steps');
    await expect(gapBefore(firstOf(canvasElement, '.ui-section'))).toBe(55);
  },
};

export const TitleAndSection = {
  tags: ['visual-none'],
  args: { ...fixtures.underTitle, text: '# Answer\n\n## Steps\n\nRun it.' },
  play: async ({ canvasElement }: Play) => {
    await expect(gapBefore(firstOf(canvasElement, '.ui-section'))).toBe(34);
  },
};

export const CodeBlocks = {
  tags: ['visual-narrow'],
  args: fixtures.codeBlocks,
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '1000px';
    const list = '.ui-inline-diff [data-ui-hunk] > ol';
    await expect(firstOf(canvasElement, list).getBoundingClientRect().height).toBe(80);
    for (const [change, wash] of [
      ['added', '--ui-color-agent-done-wash'],
      ['removed', '--ui-color-agent-error-wash'],
    ] as const)
      await expect(
        styleOf(canvasElement, `${list} > [data-change="${change}"]`).backgroundColor,
      ).toBe(tokenRgb(wash));
    await expect(firstOf(canvasElement, '.ui-table')).toHaveAccessibleName('Count the open orders');
    await expect(canvasElement.querySelectorAll('tbody tr')).toHaveLength(2);
    await expect(firstOf(canvasElement, 'tbody td')).toHaveTextContent('12');
    await expect(styleOf(canvasElement, 'tbody td').textAlign).toBe('end');
    await expect(styleOf(canvasElement, 'tbody td + td').textAlign).toBe('start');
    canvasElement.style.inlineSize = '320px';
    await expect(canvasElement.scrollWidth).toBeLessThanOrEqual(320);
    canvasElement.style.removeProperty('inline-size');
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
      sections: [],
      ids: [],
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
    await expect(canvasElement.querySelectorAll('.ui-section[data-section] > h2').length).toBe(2);
  },
};

export const Elements = {
  tags: ['visual-narrow', 'visual-print'],
  args: fixtures.elements,
  play: async ({ canvasElement }: Play) => {
    const headings = [...canvasElement.querySelectorAll<HTMLElement>('h2')];
    await expect(headings.length).toBe(3);
    for (const heading of headings)
      await expect(gapBefore(heading.parentElement ?? heading)).toBe(89);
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

export const FullWidth = {
  tags: ['visual-none'],
  args: {
    ...fixtures.default,
    text: `${longText}\n\n- ${longText}\n\n1. ${longText}\n\n> ${longText}\n\n> [!NOTE]\n> ${longText}`,
  },
  play: async ({ canvasElement }: Play) =>
    takesTextWidth(canvasElement, '.ui-markdown', ['p', 'ul', 'ol', '.ui-quote', '.ui-callout']),
};
