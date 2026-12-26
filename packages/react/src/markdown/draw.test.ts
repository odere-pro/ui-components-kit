import { markdown } from '@odere-pro/ui-components-kit-core';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import Markdown from '../components/Markdown/Markdown.tsx';
import MarkdownOwn from '../components/Markdown/stories/MarkdownOwn.tsx';
import { joinTexts } from './draw.ts';

const { texts } = markdown.fixtures.default;
const text = 'Press <kbd>Ctrl</kbd> and <kbd>C</kbd>, *then* wait.';

describe('the texts that stand side by side', () => {
  it('become 1 text node, as in Astro', () => {
    expect(renderToString(createElement(Markdown, { texts, text }))).toContain(
      '<p>Press Ctrl and C, <em>then</em> wait.</p>',
    );
  });

  it('stay apart when the page draws each text itself', () => {
    const html = renderToString(
      createElement(Markdown, { texts, text, components: { text: MarkdownOwn } }),
    );
    expect(html.match(/data-own="text"/g)?.length).toBeGreaterThan(3);
  });

  it('are joined with no change of the tree', () => {
    const nodes = [
      { type: 'text', text: 'a' },
      { type: 'text', text: 'b' },
      { type: 'break' },
      { type: 'text', text: 'c' },
    ] as const;
    expect(joinTexts(nodes)).toEqual([
      { type: 'text', text: 'ab' },
      { type: 'break' },
      { type: 'text', text: 'c' },
    ]);
    expect(nodes).toHaveLength(4);
    expect(joinTexts([])).toEqual([]);
  });
});
