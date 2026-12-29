import {
  appNavList,
  copy,
  filters,
  largeFigure,
  mode,
  popoverPanel,
  progress,
  rowNotes,
  scrollspy,
  searchWindow,
} from '@odere-pro/ui-components-kit-core';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import {
  currentHrefs,
  leaveTheTarget,
  scrollTo,
  scrollToShare,
} from '@odere-pro/ui-components-kit-test-kit/nav-page.ts';
import {
  keepSides,
  startSideControls,
} from '@odere-pro/ui-components-kit-test-kit/side-controls.ts';
import { settled } from '@odere-pro/ui-components-kit-test-kit/wait.ts';
import { caption } from '../../compositions/diagram-with-a-key/data.ts';
import { keepPage, startExample, type Play } from '../../compositions/shared/story.ts';
import LiveDocs from './LiveDocs.svelte';
import { caseId, cases } from './cases.ts';
import { bindLiveDocs } from './live-docs.ts';
import { parts } from './page.ts';

const start = async (canvas: HTMLElement) => {
  await startExample(
    canvas,
    (scope) => copy.bindCopyButtons(scope, { writeText: fn(() => Promise.resolve()) }),
    (scope) => copy.bindInlineCommands(scope, { writeText: fn(() => Promise.resolve()) }),
    appNavList.bindAppNavs,
    filters.bindFilterBars,
    largeFigure.bindLargeFigures,
    popoverPanel.bindPopovers,
    rowNotes.bindRowNotes,
    searchWindow.bindSearchDialogs,
    bindLiveDocs,
    () => scrollspy.bindPageScrollspy(window),
    (scope) => progress.watchProgress(scope, window),
    (scope) =>
      mode.bindModeSwitches(scope, {
        root: document.documentElement,
        query: window.matchMedia('(prefers-color-scheme: light)'),
        storage: undefined,
      }),
  );
  startSideControls(canvas);
  return within(canvas);
};

const cleanPage = () => {
  const stop = keepPage();
  const putBack = keepSides();
  return () => {
    stop();
    putBack();
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
  };
};

const wide = (canvas: HTMLElement) => {
  canvas.style.inlineSize = '1440px';
};

const phone = (canvas: HTMLElement) => {
  canvas.style.inlineSize = '390px';
};

const partNav = (canvas: HTMLElement) => within(canvas).getByRole('navigation', { name: 'Parts' });

const searchWindowOf = async (canvas: HTMLElement) => {
  const layer = within(canvas).getByRole('dialog', { name: 'Search the docs' });
  await settled(layer);
  return within(layer);
};

export default {
  title: 'Examples/Live docs',
  id: 'examples-live-docs',
  component: LiveDocs,
  parameters: { layout: 'fullscreen' },
  beforeEach: cleanPage,
};

export const Default = {
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    await expect(canvas.getByRole('heading', { level: 1 })).toHaveTextContent('Store orders');
    const titles = canvas
      .getAllByRole('heading', { level: 2 })
      .map((title) => title.textContent?.trim() ?? '');
    for (const { title } of parts)
      await expect(titles.some((text) => text.endsWith(title))).toBe(true);
    for (const { id, items } of parts)
      for (const target of [id, ...items.map((item) => item.id)])
        await expect(canvasElement.querySelectorAll(`[id="${target}"]`)).toHaveLength(1);
  },
};

export const ReadsAPart = {
  tags: ['visual-none'],
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    wide(canvasElement);
    await scrollTo('parts-of-the-service');
    await expect(currentHrefs(partNav(canvasElement))).toEqual(['#architecture']);
    await expect(firstOf(canvasElement, '.live-docs-bar > p')).toHaveTextContent('Part 3 of 6');
    const outline = canvas.getByRole('navigation', { name: 'Sections of Architecture' });
    await expect(currentHrefs(outline)).toEqual(['#parts-of-the-service']);
    await expect(canvas.queryByRole('navigation', { name: 'Sections of Set up' })).toBeNull();
    const next = canvas.getByRole('link', { name: 'Next: Reference' });
    await userEvent.click(next);
    await waitFor(() => expect(currentHrefs(partNav(canvasElement))).toEqual(['#reference']));
    await scrollToShare(1);
    await expect(canvas.getByRole('progressbar', { name: 'Read so far' })).toHaveAttribute(
      'aria-valuetext',
      '100%',
    );
  },
};

export const FindsACommand = {
  tags: ['visual-none'],
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    wide(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Search' }));
    const layer = await searchWindowOf(canvasElement);
    await userEvent.type(layer.getByRole('combobox'), 'make test unit');
    const found = layer.getAllByRole('option').filter((option) => option.checkVisibility());
    await expect(found.map((option) => option.getAttribute('href'))).toEqual([
      '#command-make-test-unit',
    ]);
    await waitFor(() => expect(layer.getByRole('status')).toHaveTextContent('Results: 1'));
    await userEvent.keyboard('{Enter}');
    await expect(canvas.queryByRole('dialog')).toBeNull();
    await waitFor(() => expect(window.location.hash).toBe('#command-make-test-unit'));
    const row = firstOf(canvasElement, '#command-make-test-unit');
    await waitFor(() => expect(row.getBoundingClientRect().top).toBeLessThan(window.innerHeight));
    await expect(row.getBoundingClientRect().top).toBeGreaterThanOrEqual(0);
  },
};

export const LeftColumnClosed = {
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    wide(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Site' }));
    await expect(canvas.queryByRole('navigation', { name: 'Parts' })).toBeNull();
    const opener = canvas.getByRole('button', { name: 'Search the docs' });
    await userEvent.click(opener);
    const layer = await searchWindowOf(canvasElement);
    await expect(layer.getByRole('combobox')).toHaveFocus();
    await userEvent.click(layer.getByRole('button', { name: 'Close the search' }));
    await expect(canvas.queryByRole('dialog')).toBeNull();
    await expect(opener).toHaveFocus();
  },
};

export const OpensARow = {
  tags: ['visual-none'],
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    wide(canvasElement);
    const filter = within(canvas.getByRole('group', { name: 'Filter by result or check' }));
    await userEvent.click(filter.getByRole('button', { name: /^Fail/ }));
    const table = within(canvas.getByRole('table', { name: 'Test cases' }));
    const misses = cases.filter(({ expected, found }) => expected !== found);
    await expect(table.getAllByRole('rowheader')).toHaveLength(misses.length);
    const row = firstOf<HTMLElement>(canvasElement, `#${caseId(misses[0]?.name ?? '')}`);
    const note = table.getByText('Expected: Not late. Found: Late.');
    row.focus();
    await userEvent.keyboard('{Enter}');
    await expect(note).toBeVisible();
    await userEvent.keyboard(' ');
    await expect(note).not.toBeVisible();
    await userEvent.click(within(row).getByRole('rowheader'));
    await expect(note).toBeVisible();
    await userEvent.click(table.getByRole('button', { name: 'Close' }));
    await expect(note).not.toBeVisible();
    await expect(row).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await userEvent.tab();
    await expect(table.getByRole('button', { name: 'Close' })).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    await expect(note).not.toBeVisible();
    await expect(row).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await userEvent.click(filter.getByRole('button', { name: /^Pass/ }));
    await expect(note).not.toBeVisible();
    await scrollToShare(0);
  },
};

export const LargeDiagram = {
  tags: ['visual-none'],
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    wide(canvasElement);
    const button = canvas.getByRole('button', { name: 'Open large' });
    await userEvent.click(button);
    const layer = canvas.getByRole('dialog', { name: caption });
    await settled(layer);
    await expect(within(layer).getByRole('img')).toBeVisible();
    await userEvent.click(within(layer).getByRole('button', { name: 'Close' }));
    await expect(layer).not.toBeVisible();
    await expect(button).toHaveFocus();
  },
};

export const OnAPhone = {
  tags: ['visual-narrow'],
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    phone(canvasElement);
    await expect(canvas.queryByRole('navigation', { name: 'Parts' })).toBeNull();
    await expect(canvasElement.scrollWidth).toBeLessThanOrEqual(390);
    await userEvent.click(canvas.getByRole('button', { name: 'Parts' }));
    const list = canvas.getByRole('navigation', { name: 'Parts of the docs' });
    await userEvent.click(within(list).getByRole('link', { name: /Architecture/ }));
    await expect(canvas.queryByRole('dialog')).toBeNull();
    await expect(firstOf(canvasElement, '.live-docs-place')).toHaveTextContent('Part 3 of 6');
    const menu = canvas.getByRole('navigation', { name: 'In this part: Architecture' });
    await expect(menu).toBeInTheDocument();
    await leaveTheTarget();
  },
};

export const DocumentPage = {
  args: { document: 'sent-orders' },
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    await expect(canvas.getByRole('heading', { level: 1 })).toHaveTextContent('Sent orders');
    const path = within(canvas.getByRole('navigation', { name: 'Path' }));
    await expect(path.getByRole('link', { name: 'Store orders docs' })).toHaveAttribute(
      'href',
      './?path=/story/examples-live-docs--default',
    );
    await expect(
      canvas.getByRole('link', { name: 'Link to If the van comes back' }),
    ).toHaveAttribute('href', '#if-the-van-comes-back');
  },
};

export const SecondDocument = {
  args: { document: 'reports' },
  tags: ['!dev', 'visual-none'],
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    await expect(canvas.getByRole('heading', { level: 1 })).toHaveTextContent('Reports');
  },
};
