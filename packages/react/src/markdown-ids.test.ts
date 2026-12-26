import { docLayout, frame, markdown } from '@odere-pro/ui-components-kit-core';
import { createElement, type ComponentType, type ReactNode } from 'react';
import { renderToReadableStream, renderToString } from 'react-dom/server';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import DocLayout from './components/DocLayout/DocLayout.tsx';
import Frame from './components/Frame/Frame.tsx';
import Markdown from './components/Markdown/Markdown.tsx';
import { openTestPage, type TestPage } from './test/browser-page.ts';
import * as pages from './test/markdown-pages.tsx';

type PagesWindow = Window & { testPage: typeof pages };

const { texts } = markdown.fixtures.default;
const text = '# A\n\n[b](#b)\n\n## B';
const other = '# C\n\n[d](#d)\n\n## D';
const first: pages.Row = { key: 'first', text };
const second: pages.Row = { key: 'second', text };
const third: pages.Row = { key: 'third', text };
const two = [first, second];

const plain = ['a', 'b'];
const later = ['text-2-a', 'text-2-b'];
const links = (...prefixes: string[]) => prefixes.map((prefix) => [`#${prefix}b`]);

const idsOf = (html: string): string[] =>
  [...html.matchAll(/ id="([^"]+)"/g)].map(([, id = '']) => id);
const twice = (ids: readonly string[]): string[] => ids.filter((id, i) => ids.indexOf(id) !== i);

describe('requests', () => {
  it('2 open server requests do not share the ids of their texts', async () => {
    const open: (() => void)[] = [];
    const gates = [0, 1].map(() => new Promise<void>((done) => open.push(done)));
    const streams = await Promise.all(
      gates.map((gate) => renderToReadableStream(pages.requestPage(gate))),
    );
    open[1]?.();
    await streams[1]?.allReady;
    open[0]?.();
    await streams[0]?.allReady;
    const html = await Promise.all(streams.map((stream) => new Response(stream).text()));
    for (const page of html) expect(idsOf(page)).toEqual([...plain, ...later]);
  });
});

describe('layouts', () => {
  const slot = (key: number) => createElement(Markdown, { key, texts, text });
  const layouts: [string, unknown, object][] = [
    ['Frame', Frame, frame.fixtures.default],
    ['DocLayout', DocLayout, docLayout.fixtures.default],
  ];

  it.each(layouts)('a server page in a %s holds no id 2 times', (_, layout, args) => {
    const html = renderToString(
      createElement(layout as ComponentType<{ children: ReactNode }>, {
        ...args,
        children: [slot(1), slot(2)],
      }),
    );
    expect(idsOf(html)).toEqual(expect.arrayContaining([...plain, ...later]));
    expect(twice(idsOf(html))).toEqual([]);
  });
});

const useBrowser = () => {
  let opened: TestPage;

  beforeAll(async () => {
    opened = await openTestPage('./markdown-pages.tsx');
  }, 90_000);
  afterAll(() => opened.close());
  beforeEach(() => {
    opened.faults.length = 0;
  });

  return {
    faults: () => opened.faults,
    show: (rows: readonly pages.Row[], place: pages.Place, strict = true) =>
      opened.page.evaluate(
        ([given, at, isStrict]) =>
          (window as unknown as PagesWindow).testPage.show(given, at, isStrict),
        [rows, place, strict] as const,
      ),
    change: (rows: readonly pages.Row[]) =>
      opened.page.evaluate(
        (given) => (window as unknown as PagesWindow).testPage.change(given),
        rows,
      ),
    hydrate: (html: string, rows: readonly pages.Row[], place: pages.Place) =>
      opened.page.evaluate(
        ([server, given, at]) =>
          (window as unknown as PagesWindow).testPage.hydrate(server, given, at),
        [html, rows, place] as const,
      ),
    ids: () => opened.page.evaluate(() => (window as unknown as PagesWindow).testPage.idsByText()),
    links: () =>
      opened.page.evaluate(() => (window as unknown as PagesWindow).testPage.linksByText()),
    lost: () =>
      opened.page.evaluate(() => (window as unknown as PagesWindow).testPage.linksWithError()),
  };
};

describe('strict', () => {
  const browser = useBrowser();

  it.each(['shared', 'alone'] as const)('on the server, %s texts keep their ids', (place) => {
    const strict = idsOf(renderToString(pages.pageOf(two, place, true)));
    expect(strict).toEqual(idsOf(renderToString(pages.pageOf(two, place, false))));
    expect(strict).toEqual(place === 'shared' ? [...plain, ...later] : [...plain, ...plain]);
  });

  it.each(['shared', 'alone'] as const)(
    'in the browser, %s texts keep their ids',
    async (place) => {
      for (const strict of [false, true]) {
        await browser.show(two, place, strict);
        await expect.poll(browser.ids).toEqual([plain, later]);
      }
      expect(browser.faults()).toEqual([]);
    },
  );
});

describe('hydration', () => {
  const browser = useBrowser();

  it.each(['shared', 'alone'] as const)('%s texts wake up with no double id', async (place) => {
    const html = renderToString(pages.pageOf(two, place));
    expect(twice(idsOf(html))).toEqual(place === 'alone' ? plain : []);
    expect(await browser.hydrate(html, two, place)).toEqual([]);
    await expect.poll(browser.ids).toEqual([plain, later]);
    expect(await browser.links()).toEqual(links('', 'text-2-'));
    expect(await browser.lost()).toEqual([]);
    expect(browser.faults()).toEqual([]);
  });
});

describe.each(['shared', 'alone'] as const)('changes of %s texts', (place) => {
  const browser = useBrowser();

  const holds = async (ids: string[][], hrefs: string[][]) => {
    await expect.poll(browser.ids).toEqual(ids);
    expect(await browser.links()).toEqual(hrefs);
    expect(await browser.lost()).toEqual([]);
    expect(browser.faults()).toEqual([]);
  };

  it('a text leaves, and the next texts move up', async () => {
    await browser.show([first, second, third], place);
    await holds([plain, later, ['text-3-a', 'text-3-b']], links('', 'text-2-', 'text-3-'));
    await browser.change([second, third]);
    await holds([plain, later], links('', 'text-2-'));
  });

  it('a new text comes before the first one, and the first keeps its ids', async () => {
    await browser.show([first], place);
    await holds([plain], links(''));
    await browser.change([second, first]);
    await holds([later, plain], links('text-2-', ''));
  });

  it('a new text of the first one takes and gives back the prefix', async () => {
    await browser.show(two, place);
    await holds([plain, later], links('', 'text-2-'));
    await browser.change([{ ...first, text: other }, second]);
    await holds([['c', 'd'], plain], [['#d'], ['#b']]);
    await browser.change(two);
    await holds([plain, later], links('', 'text-2-'));
  });

  it('a new idPrefix counts, and the next text follows', async () => {
    await browser.show(two, place);
    await browser.change([{ ...first, idPrefix: 'x-' }, second]);
    await holds([['x-a', 'x-b'], plain], links('x-', ''));
    await browser.change(two);
    await holds([plain, later], links('', 'text-2-'));
  });

  it('a text that becomes a tree stops counting, and counts again as a text', async () => {
    await browser.show(two, place);
    await browser.change([{ key: 'first', tree: text, idPrefix: 't-' }, second]);
    await holds([['t-a', 't-b'], plain], links('t-', ''));
    await browser.change(two);
    await holds([plain, later], links('', 'text-2-'));
  });
});

describe('frames', () => {
  const browser = useBrowser();

  it('the texts of 2 Frames share no id', async () => {
    await browser.show(two, 'frames');
    await expect.poll(browser.ids).toEqual([plain, later]);
    expect(await browser.lost()).toEqual([]);
    expect(browser.faults()).toEqual([]);
  });
});
