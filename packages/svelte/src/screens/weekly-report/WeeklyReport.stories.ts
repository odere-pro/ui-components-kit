import {
  appNavList,
  copy,
  popoverPanel,
  scrollspy,
  toastMessages,
} from '@odere-pro/ui-components-kit-core';
import { currentHrefs, leaveTheTarget } from '@odere-pro/ui-components-kit-test-kit/nav-page.ts';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
import { keepPage, startExample, type Play } from '../../compositions/shared/story.ts';
import WeeklyReport from './WeeklyReport.svelte';
import { weeklyReport } from './weekly-report.ts';

const start = async (canvas: HTMLElement) => {
  const print = fn();
  const writeText = fn(() => Promise.resolve());
  await startExample(
    canvas,
    appNavList.bindAppNavs,
    popoverPanel.bindPopovers,
    toastMessages.bindToasts,
    () => scrollspy.bindPageScrollspy(window),
    (root) => copy.bindCopyButtons(root, { writeText }, { resetMs: 60000 }),
    weeklyReport(print),
  );
  return { canvas: within(canvas), print, writeText };
};

export default {
  title: 'Examples/Weekly report',
  id: 'examples-weekly-report',
  component: WeeklyReport,
  parameters: { layout: 'fullscreen' },
  beforeEach: keepPage,
};

export const Default = {
  play: async ({ canvasElement }: Play) => {
    const { canvas } = await start(canvasElement);
    await expect(canvas.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    await expect(canvas.getByText(/^Approved by/)).toBeVisible();
    const table = canvas.getByRole('table', { name: 'Orders and sales of all stores' });
    const rows = within(table).getAllByRole('row');
    await expect(rows).toHaveLength(8);
    await expect(rows.at(-1)).toHaveTextContent('All stores18320 287 kr');
  },
};

export const Draft = {
  name: 'Not approved yet',
  args: { state: 'draft' },
  play: async ({ canvasElement }: Play) => {
    const { canvas } = await start(canvasElement);
    await expect(canvas.getByText('Not approved')).toBeVisible();
    await expect(canvas.getByRole('note', { name: 'This report waits for you' })).toBeVisible();
  },
};

export const Approves = {
  args: { state: 'draft' },
  tags: ['visual-none'],
  play: async ({ canvasElement }: Play) => {
    const { canvas } = await start(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Approve the report' }));
    await expect(canvas.getByText(/^Approved by the head of stores/)).toBeVisible();
    await expect(canvas.queryByRole('note')).toBeNull();
    await expect(canvas.getByRole('heading', { name: 'Weekly report' })).toHaveFocus();
    await userEvent.click(canvas.getByRole('button', { name: 'Undo' }));
    await expect(canvas.getByRole('button', { name: 'Approve the report' })).toHaveFocus();
    await expect(canvas.getByText('Not approved')).toBeVisible();
  },
};

export const Shares = {
  name: 'Shares the link',
  play: async ({ canvasElement }: Play) => {
    const { canvas, print, writeText } = await start(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Print' }));
    await expect(print).toHaveBeenCalledOnce();
    await userEvent.click(canvas.getByRole('button', { name: 'Share' }));
    await userEvent.click(await canvas.findByRole('button', { name: 'Copy the link' }));
    await expect(writeText).toHaveBeenCalledWith('https://example.com/reports/2026-51');
    await waitFor(() => expect(canvas.getByRole('button', { name: 'Copied' })).toBeVisible());
  },
};

export const Jumps = {
  name: 'Jumps to a section',
  tags: ['visual-none'],
  play: async ({ canvasElement }: Play) => {
    const { canvas } = await start(canvasElement);
    const toc = canvas.getByRole('navigation', { name: 'On this page' });
    await userEvent.click(within(toc).getByRole('link', { name: 'The late orders' }));
    await waitFor(() => expect(currentHrefs(toc)).toEqual(['#late']));
    await waitFor(() =>
      expect(canvas.getByRole('heading', { name: 'The late orders' }).parentElement).toHaveFocus(),
    );
    await leaveTheTarget();
  },
};
