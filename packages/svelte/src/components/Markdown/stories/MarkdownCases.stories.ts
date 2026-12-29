import { markdown } from '@odere-pro/ui-components-kit-core';
import '@odere-pro/ui-components-kit-css/components/part.css';
import { expect, userEvent } from 'storybook/test';
import Markdown from '../Markdown.svelte';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';

type Play = { canvasElement: HTMLElement };

const { default: base, inPart } = markdown.fixtures;
const longest = `R-${'1'.repeat(22)}`;

const all = (root: HTMLElement, selector: string) => [
  ...root.querySelectorAll<HTMLElement>(selector),
];

const inlineCode = `Run \`make check\` before you read [the rule of \`make docs\`](#the-command-make-check).

### The command \`make check\`

| Command | Time (s) |
|---|--:|
| \`make check\` | 40 |

\`\`\`bash
make check
\`\`\`
`;

export default {
  title: 'Compositions/Markdown/Markdown/Cases',
  id: 'components-markdown-cases',
  component: Markdown,
};

export const InlineCode = {
  args: { ...base, text: inlineCode },
  play: async ({ canvasElement }: Play) => {
    const inLine = all(canvasElement, 'code').filter((code) => code.closest('pre') === null);
    await expect(inLine).toHaveLength(4);
    for (const code of inLine) {
      const style = getComputedStyle(code);
      const around = getComputedStyle(code.parentElement ?? code);
      for (const name of ['fontFamily', 'fontSize', 'fontWeight', 'lineHeight'] as const)
        await expect(style[name]).toBe(around[name]);
      await expect(style.fontStyle).toBe('italic');
      const colour = code.closest('a') ? around.color : tokenRgb('--ui-color-code-option');
      await expect(style.color).toBe(colour);
    }
    const block = getComputedStyle(firstOf(canvasElement, 'pre > code'));
    await expect(block.fontFamily).toMatch(/^"?Fragment Mono/);
    await expect(block.fontStyle).toBe('normal');
    await expect(block.color).toBe(tokenRgb('--ui-color-text'));
  },
};

export const ShortIds = {
  tags: ['visual-none'],
  args: {
    ...base,
    text: `## The rule ${longest}\n\nThe rules R-M10 and ${longest} are in write-a-spec.md, and the text of docs/write-a-spec.md has ${longest}1 too.`,
  },
  play: async ({ canvasElement }: Play) => {
    const ids = all(canvasElement, '[data-unbroken]');
    await expect(ids.map((id) => id.textContent)).toEqual([
      longest,
      'R-M10',
      longest,
      'write-a-spec.md',
    ]);
    canvasElement.style.inlineSize = '320px';
    await expect(canvasElement.scrollWidth).toBeLessThanOrEqual(320);
    for (let width = 320; width >= 280; width -= 5) {
      canvasElement.style.inlineSize = `${String(width)}px`;
      for (const id of ids.slice(1)) await expect(id.getClientRects()).toHaveLength(1);
    }
    canvasElement.style.removeProperty('inline-size');
  },
};

export const HeadingLinks = {
  tags: ['visual-none'],
  args: { ...inPart, texts: { ...base.texts, headingLink: 'Link to {heading}' } },
  play: async ({ canvasElement }: Play) => {
    const links = all(canvasElement, 'h2 > [data-part="heading-link"]');
    await expect(links).toHaveLength(2);
    for (const [at, name] of ['Install', 'Use'].entries()) {
      const link = firstOf<HTMLElement>(canvasElement, `h2 > a[href="#${name.toLowerCase()}"]`);
      await expect(link).toBe(links[at]);
      await expect(link).toHaveAccessibleName(`Link to ${name}`);
      await expect(getComputedStyle(link).opacity).toBe('0');
      await userEvent.tab();
      await expect(link).toHaveFocus();
      await expect(getComputedStyle(link).opacity).toBe('1');
    }
    links.at(-1)?.blur();
  },
};

export const PartFocus = {
  tags: ['visual-none'],
  args: base,
  play: async ({ canvasElement }: Play) => {
    const root = document.createElement('article');
    root.className = 'ui-part ui-markdown';
    root.tabIndex = -1;
    root.append(document.createElement('header'), document.createElement('p'));
    const title = document.createElement('h1');
    title.textContent = 'The guide';
    root.firstElementChild?.append(title);
    canvasElement.append(root);
    await userEvent.tab();
    root.focus();
    const ring = getComputedStyle(title);
    await expect(ring.outlineStyle).toBe('solid');
    await expect(ring.outlineColor).toBe(tokenRgb('--ui-color-focus'));
    await expect(getComputedStyle(root).outlineStyle).toBe('none');
    root.remove();
  },
};
