import { copy, scrollspy, tableScroll } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { gapBetween } from '@odere-pro/ui-components-kit-test-kit/layout.ts';
import {
  currentHrefs,
  focusRing,
  leaveTheTarget,
} from '@odere-pro/ui-components-kit-test-kit/nav-page.ts';
import MarkdownAsPage from './MarkdownAsPage.svelte';
import { stopComponentScripts } from '../../../test/component-scripts.ts';

type Play = { canvasElement: HTMLElement };

const TOP_BAR = 55;

const flow = [
  ['P', 0],
  ['P', 21],
  ['H2', 89],
  ['P', 21],
  ['P', 21],
  ['UL', 21],
  ['DIV', 21],
  ['DIV', 21],
  ['DIV', 21],
  ['P', 21],
  ['H2', 89],
  ['P', 21],
  ['H3', 55],
  ['P', 21],
  ['H2', 89],
] as const;

const stops: (() => void)[] = [];

const start = (canvas: HTMLElement, width: number, copied: string[] = []) => {
  canvas.style.inlineSize = `${String(width)}px`;
  stopComponentScripts();
  const writer = {
    writeText: (text: string) => {
      copied.push(text);
      return Promise.resolve();
    },
  };
  stops.push(
    copy.bindCopyButtons(canvas, writer, { resetMs: 60_000 }),
    scrollspy.bindPageScrollspy(window),
    tableScroll.bindTableScrolls(canvas),
  );
};

const leave = () => () => {
  stops.splice(0).forEach((stop) => stop());
  window.history.replaceState(null, '', window.location.pathname + window.location.search);
};

const blocksOf = (canvas: HTMLElement) =>
  [...firstOf(canvas, '#p1').children]
    .flatMap((block) => (block.matches('.ui-section') ? [...block.children] : [block]))
    .filter((block) => block.getBoundingClientRect().height > 0);

const flowOf = (canvas: HTMLElement) => {
  const blocks = blocksOf(canvas);
  return flow.map((_, at) => {
    const [before, block] = [blocks[at - 1], blocks[at]];
    if (block === undefined) return [];
    return [block.tagName, before === undefined ? 0 : gapBetween(before, block)];
  });
};

const toc = (canvas: HTMLElement) =>
  within(canvas).getByRole('navigation', { name: 'On this page' });

const target = (id: string) => {
  const element = document.getElementById(id);
  if (element === null) throw new Error(`no #${id} in the story`);
  return element;
};

const follow = async (canvas: HTMLElement, link: string, id: string, bar = 0) => {
  await userEvent.click(firstOf(canvas, link));
  await waitFor(() => expect(target(id).getBoundingClientRect().top).toBeCloseTo(bar, 0));
};

const actsAsAPage = async ({ canvasElement }: Play) => {
  const copied: string[] = [];
  await document.fonts.ready;
  start(canvasElement, 1440, copied);
  await expect(flowOf(canvasElement)).toEqual(flow);
  const headings = [...canvasElement.querySelectorAll('main :is(h1, h2, h3, h4)')];
  await expect(headings.map((heading) => heading.tagName)).toEqual(['H1', 'H2', 'H2', 'H3', 'H2']);

  await userEvent.click(within(canvasElement).getByRole('button', { name: 'Copy First' }));
  await expect(copied).toEqual(['make check']);

  await follow(canvasElement, 'main a[href="#third"]', 'third');
  await waitFor(() => expect(target('third')).toHaveFocus());
  await expect(currentHrefs(toc(canvasElement))).toEqual(['#third']);
  await userEvent.tab();
  await expect(firstOf(canvasElement, 'main a[href="#first"]')).toHaveFocus();

  await follow(canvasElement, 'main a[href="#first"]', 'first');
  await waitFor(() => expect(target('first')).toHaveFocus());
  await expect(currentHrefs(toc(canvasElement))).toEqual(['#first']);
  await userEvent.tab();
  await expect(within(canvasElement).getByRole('region', { name: 'First' })).not.toHaveFocus();
  await expect(firstOf(canvasElement, 'main button[data-label="Copy"]')).toHaveFocus();

  await follow(canvasElement, '.ui-toc a[href="#second"]', 'second');
  await waitFor(() => expect(target('second')).toHaveFocus());

  await follow(canvasElement, 'main a[href="#inner"]', 'inner');
  await expect(currentHrefs(toc(canvasElement))).toEqual(['#second']);

  await follow(canvasElement, '.ui-part-nav a', 'p1');
  await waitFor(() => expect(target('p1')).toHaveFocus());
  await expect(
    currentHrefs(within(canvasElement).getByRole('navigation', { name: 'Parts' })),
  ).toEqual(['#p1']);
  await leaveTheTarget();
  canvasElement.style.removeProperty('inline-size');
};

export default {
  title: 'Compositions/Markdown/Markdown/In a page',
  id: 'components-markdown-in-a-page',
  component: MarkdownAsPage,
  parameters: { layout: 'fullscreen' },
  beforeEach: leave,
};

export const Default = { args: { byHand: false }, play: actsAsAPage };

export const ByHand = {
  tags: ['!dev', 'visual-none'],
  args: { byHand: true },
  play: actsAsAPage,
};

export const FocusOnAHeading = {
  tags: ['visual-none'],
  args: { byHand: false },
  play: async ({ canvasElement }: Play) => {
    await document.fonts.ready;
    start(canvasElement, 1440);
    await expect(firstOf(canvasElement, 'article.ui-markdown')).toHaveAccessibleName('The page');
    await follow(canvasElement, 'main a[href="#inner"]', 'inner');
    await waitFor(() => expect(target('inner')).toHaveFocus());
    await focusRing(target('inner'));
    target('p1').focus();
    await focusRing(target('p1'));
    canvasElement.style.removeProperty('inline-size');
  },
};

export const UnderTheTopBar = {
  tags: ['visual-none'],
  args: { byHand: false },
  play: async ({ canvasElement }: Play) => {
    await document.fonts.ready;
    start(canvasElement, 390);
    for (const id of ['third', 'inner', 'first']) {
      await follow(canvasElement, `main a[href="#${id}"]`, id, TOP_BAR);
      await waitFor(() => expect(target(id)).toHaveFocus());
    }
    canvasElement.style.removeProperty('inline-size');
  },
};
