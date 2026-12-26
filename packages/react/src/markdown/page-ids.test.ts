import { readFileSync } from 'node:fs';
import { frame, markdown } from '@odere-pro/ui-components-kit-core';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import Frame from '../components/Frame/Frame.tsx';
import Markdown from '../components/Markdown/Markdown.tsx';
import { renderHtml, renderOnOnePage } from '../test/render-html.ts';

const { texts } = markdown.fixtures.default;
const text = '# A\n\n[b](#b)\n\n## B';
const part = { props: { texts, text } };

const idsOf = (html = ''): string[] =>
  [...html.matchAll(/ id="([^"]+)"/g)].map(([, id = '']) => id);

describe('the ids of the texts on 1 page', () => {
  it('gives a prefix to each id of a later text, and its links follow', async () => {
    const [first, second, third] = await renderOnOnePage(Markdown, [part, part, part]);
    expect(idsOf(first)).toEqual(['a', 'b']);
    expect(idsOf(second)).toEqual(['text-2-a', 'text-2-b']);
    expect(second).toContain('href="#text-2-b"');
    expect(idsOf(third)).toEqual(['text-3-a', 'text-3-b']);
  });

  it('keeps the ids of a text that has no id of an earlier text', async () => {
    const other = { props: { texts, text: '# C' } };
    const [, second] = await renderOnOnePage(Markdown, [part, other]);
    expect(idsOf(second)).toEqual(['c']);
  });

  it('keeps the prefix that the page gives', async () => {
    const own = { props: { texts, text, idPrefix: 'x-' } };
    const [, second] = await renderOnOnePage(Markdown, [part, own]);
    expect(idsOf(second)).toEqual(['x-a', 'x-b']);
  });

  it('starts again for each request, also after a request that failed', async () => {
    const refused = { props: { texts, text, level: 3 } };
    await expect(renderOnOnePage(Markdown, [part, refused])).rejects.toThrow('level:');
    const requests = await Promise.all([1, 2].map(() => renderHtml(Markdown, part)));
    for (const html of requests) expect(idsOf(html)).toEqual(['a', 'b']);
  });
});

describe('the texts in the slots of a Frame are on 1 page', () => {
  const inFrame = () => {
    const slot = () => createElement(Markdown, { texts, text });
    return renderToString(
      createElement(Frame, {
        ...frame.fixtures.default,
        left: slot(),
        header: slot(),
        children: slot(),
        right: slot(),
      }),
    );
  };

  it('gives no id 2 times, in each request', () => {
    const wanted = ['', 'text-2-', 'text-3-', 'text-4-'].flatMap((prefix) => [
      `${prefix}a`,
      `${prefix}b`,
    ]);
    for (const html of [inFrame(), inFrame()])
      expect(idsOf(html).filter((id) => id !== 'main')).toEqual(wanted);
  });

  it('adds no element and no client directive to the Frame', () => {
    const html = renderToString(createElement(Frame, frame.fixtures.default));
    expect(html).toMatch(/^<div class="ui-frame"><aside /);
    const source = readFileSync(new URL('../components/Frame/Frame.tsx', import.meta.url), 'utf8');
    expect(source).not.toContain("'use client'");
    expect(source).toContain('PageTexts');
  });
});
