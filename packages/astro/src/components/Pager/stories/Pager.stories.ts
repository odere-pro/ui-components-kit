import { pageChoice, pager } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import PagerPage from './PagerPage.astro';
import { changePages } from './change-pages.ts';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { focusRing } from '@odere-pro/ui-components-kit-test-kit/nav-page.ts';
import { stopComponentScripts } from '../../../test/component-scripts.ts';

type Play = { canvasElement: HTMLElement };

const { fixtures } = pager;
const partOf = (canvas: HTMLElement, name: string) =>
  firstOf<HTMLElement>(canvas, `[data-part="${name}"]`);
const shownIn = (canvas: HTMLElement) =>
  [...canvas.querySelectorAll('li')]
    .filter((item) => item.checkVisibility())
    .map((item) => item.textContent?.trim());
const listen = (canvas: HTMLElement) => {
  const sent: unknown[] = [];
  const hear = ({ type, detail }: Event & { detail?: unknown }) => sent.push([type, detail]);
  const types = ['changePage', 'changeSize'];
  for (const type of types) canvas.addEventListener(type, hear);
  const stop = () => types.forEach((type) => canvas.removeEventListener(type, hear));
  return { sent, stop };
};

const bind = (canvas: HTMLElement) => {
  stopComponentScripts();
  changePages(canvas);
  pageChoice.bindPagers(canvas);
};

export default {
  title: 'Components/Data/Pager',
  id: 'components-pager',
  component: PagerPage,
};

export const Default = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    bind(canvasElement);
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('navigation')).toHaveAccessibleName('Pages of the orders');
    await expect(shownIn(canvasElement)).toEqual([
      'Previous',
      '1',
      '…',
      '4',
      '5',
      '6',
      '…',
      '12',
      'Next',
    ]);
    const current = canvas.getByRole('button', { name: 'Page 5' });
    const other = canvas.getByRole('button', { name: 'Page 4' });
    await expect(current).toHaveAttribute('aria-current', 'page');
    await expect(getComputedStyle(current).borderColor).toBe(tokenRgb('--ui-color-strong'));
    await expect(getComputedStyle(other).borderColor).toBe('rgba(0, 0, 0, 0)');
    for (const item of [current, other]) {
      const { width, height } = item.getBoundingClientRect();
      await expect([width, height]).toEqual([34, 34]);
      await expect(getComputedStyle(item).backgroundColor).toBe('rgba(0, 0, 0, 0)');
    }
    await expect(canvas.getByRole('status')).toHaveTextContent('401 to 500 of 1,140');
    const select = canvas.getByRole('combobox', { name: 'Rows on each page' });
    await expect(select).toHaveValue('100');
    const tops = ['range', 'pages', 'size'].map((name) => {
      const box = partOf(canvasElement, name).getBoundingClientRect();
      return Math.round(box.top + box.height / 2);
    });
    await expect(Math.max(...tops) - Math.min(...tops)).toBeLessThanOrEqual(1);
  },
};

export const First = {
  args: fixtures.first,
  play: async ({ canvasElement }: Play) => {
    bind(canvasElement);
    await expect(shownIn(canvasElement)).toEqual(['Previous', '1', '2', '3', 'Next']);
    const { sent, stop } = listen(canvasElement);
    const previous = partOf(canvasElement, 'previous');
    await expect(previous).toHaveAttribute('aria-disabled', 'true');
    await userEvent.click(previous);
    await expect(sent).toEqual([]);
    await expect(getComputedStyle(previous).opacity).toBe('1');
    await expect(getComputedStyle(firstOf(previous, 'span')).opacity).toBe('0.4');
    stop();
  },
};

export const OnePage = {
  args: fixtures.onePage,
  play: async ({ canvasElement }: Play) => {
    bind(canvasElement);
    await expect(canvasElement.querySelector('[data-part="pages"]')).toBeNull();
    const { sent, stop } = listen(canvasElement);
    const select = within(canvasElement).getByRole('combobox');
    await userEvent.selectOptions(select, '50');
    await expect(sent).toEqual([['changeSize', { size: 50 }]]);
    await userEvent.selectOptions(select, '100');
    stop();
  },
};

export const Links = {
  args: fixtures.links,
  play: async ({ canvasElement }: Play) => {
    bind(canvasElement);
    const canvas = within(canvasElement);
    const links = canvas.getAllByRole('link');
    await expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '?page=1',
      '?page=1',
      '?page=2',
      '?page=3',
      '?page=4',
      '?page=3',
    ]);
    await expect(canvas.getByRole('link', { current: 'page' })).toHaveAccessibleName('Page 2');
    for (const link of links) {
      await userEvent.tab();
      await focusRing(link);
      await expect(getComputedStyle(link).textDecorationLine).toBe('none');
    }
  },
};

export const Loading = {
  args: fixtures.loading,
  play: async ({ canvasElement }: Play) => {
    bind(canvasElement);
    const { sent, stop } = listen(canvasElement);
    await expect(firstOf(canvasElement, 'nav')).toHaveAttribute('aria-busy', 'true');
    const controls = canvasElement.querySelectorAll<HTMLElement>('button, select');
    await expect(controls).toHaveLength(8);
    for (const control of controls) {
      await expect(control).toHaveAttribute('aria-disabled', 'true');
      await userEvent.tab();
      await focusRing(control);
      if (control.matches('button')) await userEvent.keyboard('{Enter}');
    }
    await expect(sent).toEqual([]);
    stop();
  },
};

const checkRow = async (canvas: HTMLElement, middle: Element) => {
  const [previous, next] = [partOf(canvas, 'previous'), partOf(canvas, 'next')];
  const [start, centre, end] = [previous, middle, next].map((item) => item.getBoundingClientRect());
  if (!start || !centre || !end) throw new Error('no row');
  await expect(centre.left).toBeGreaterThanOrEqual(start.right);
  await expect(centre.right).toBeLessThanOrEqual(end.left);
  await expect(Math.abs(start.top - end.top)).toBeLessThanOrEqual(1);
  await expect(centre.top).toBeLessThan(start.bottom);
  await expect(canvas.scrollWidth).toBeLessThanOrEqual(canvas.clientWidth);
};

export const Narrow = {
  args: fixtures.default,
  tags: ['visual-narrow'],
  play: async ({ canvasElement }: Play) => {
    bind(canvasElement);
    canvasElement.style.inlineSize = '320px';
    await waitFor(() => expect(shownIn(canvasElement)).toEqual(['Previous', 'Next']));
    await checkRow(canvasElement, partOf(canvasElement, 'range'));
    const size = partOf(canvasElement, 'size').getBoundingClientRect();
    const { bottom } = partOf(canvasElement, 'next').getBoundingClientRect();
    await expect(size.top).toBeGreaterThanOrEqual(bottom);
    canvasElement.style.removeProperty('inline-size');
  },
};

export const NarrowNumber = {
  args: { ...fixtures.links, range: undefined },
  tags: ['visual-none'],
  play: async ({ canvasElement }: Play) => {
    bind(canvasElement);
    canvasElement.style.inlineSize = '320px';
    await waitFor(() => expect(shownIn(canvasElement)).toEqual(['Previous', '2', 'Next']));
    await checkRow(canvasElement, firstOf(canvasElement, '[aria-current="page"]'));
    canvasElement.style.removeProperty('inline-size');
  },
};

export const LastPage = {
  args: {
    ...fixtures.first,
    page: 2,
    range: '51 to 100 of 124',
    ranges: ['1 to 50 of 124', '51 to 100 of 124', '101 to 124 of 124'],
  },
  tags: ['visual-none'],
  play: async ({ canvasElement }: Play) => {
    bind(canvasElement);
    const { sent, stop } = listen(canvasElement);
    const canvas = within(canvasElement);
    const status = canvas.getByRole('status');
    const next = canvas.getByRole('button', { name: 'Next' });
    next.focus();
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(status).toHaveTextContent('101 to 124 of 124'));
    await expect(next).toHaveFocus();
    await expect(next).toHaveAttribute('aria-disabled', 'true');
    await userEvent.keyboard('{Enter}');
    await expect(sent).toEqual([['changePage', { page: 3 }]]);
    const first = canvas.getByRole('button', { name: 'Page 1' });
    await userEvent.click(first);
    await waitFor(() => expect(status).toHaveTextContent('1 to 50 of 124'));
    await expect(first).toHaveFocus();
    await expect(first).toHaveAttribute('aria-current', 'page');
    await expect(sent).toHaveLength(2);
    stop();
  },
};
