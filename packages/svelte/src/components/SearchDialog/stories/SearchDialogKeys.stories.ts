import { searchDialog, searchWindow } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { settled } from '@odere-pro/ui-components-kit-test-kit/wait.ts';
import { stopComponentScripts } from '../../../test/component-scripts.ts';
import SearchDialog from '../SearchDialog.svelte';

type Play = { canvasElement: HTMLElement };

const { fixtures } = searchDialog;
const isMac = () => /mac|iphone|ipad/i.test(navigator.platform);
const shortcut = () => (isMac() ? '{Meta>}k{/Meta}' : '{Control>}k{/Control}');
const altEnter = '{Alt>}{Enter}{/Alt}';

const inputOf = (canvas: HTMLElement) => within(canvas).getByRole<HTMLInputElement>('combobox');
const pressed = (canvas: HTMLElement) =>
  within(canvas).getByRole('button', { pressed: true }).textContent?.trim();
const marked = (canvas: HTMLElement) =>
  [...canvas.querySelectorAll('[aria-selected="true"] [data-part="name"]')].map(
    (name) => name.textContent,
  );
const menuOf = (canvas: HTMLElement) => firstOf<HTMLElement>(canvas, '[role="menu"]');

const start = (canvas: HTMLElement) => {
  stopComponentScripts();
  canvas.style.minBlockSize = '868px';
  searchWindow.bindSearchDialogs(canvas);
  return firstOf<HTMLDialogElement>(canvas, 'dialog');
};

const opened = async (canvas: HTMLElement) => {
  const layer = start(canvas);
  await userEvent.keyboard(shortcut());
  await settled(layer);
  await expect(inputOf(canvas)).toHaveFocus();
  return layer;
};

const markupOf = (list: HTMLElement) =>
  [...list.querySelectorAll('*:not(svg *)')].map((element) => [
    element.tagName,
    element.textContent?.replace(/\s+/g, ' ').trim(),
    ...[...element.attributes]
      .filter(({ name }) => name !== 'id' && !name.startsWith('data-astro'))
      .map(({ name, value }) => `${name}=${value}`)
      .sort(),
  ]);

export default {
  title: 'Compositions/Overlays/SearchDialog (command palette)/With more keys',
  id: 'components-searchdialog-with-more-keys',
  component: SearchDialog,
};

export const FilterKeys = {
  args: fixtures.filterKeys,
  play: async ({ canvasElement }: Play) => {
    await opened(canvasElement);
    const input = inputOf(canvasElement);
    await userEvent.keyboard('shop{ArrowLeft}{ArrowLeft}{ArrowRight}');
    await expect(input.selectionStart).toBe(3);
    await expect(pressed(canvasElement)).toBe('All');
    await userEvent.keyboard('/');
    await expect(input).toHaveValue('sho/p');
    await userEvent.clear(input);
    await userEvent.keyboard('{ArrowRight}{ArrowRight}');
    await expect(pressed(canvasElement)).toBe('Stores');
    await userEvent.keyboard('{ArrowLeft}');
    await expect(pressed(canvasElement)).toBe('Orders');
    await expect(input).toHaveFocus();
    await userEvent.keyboard('/');
    await expect(within(canvasElement).getByRole('button', { name: 'Orders' })).toHaveFocus();
    await expect(input).toHaveValue('');
  },
};

export const MarkFirst = {
  args: fixtures.markFirst,
  play: async ({ canvasElement }: Play) => {
    await opened(canvasElement);
    await expect(marked(canvasElement)).toEqual(['Order 1042']);
    const signs = [...canvasElement.querySelectorAll<HTMLElement>('[data-part="enter"]')];
    const seen = signs.filter((sign) => getComputedStyle(sign).visibility === 'visible');
    await expect(seen.map((sign) => sign.closest('[role="option"]')?.ariaSelected)).toEqual([
      'true',
    ]);
    const row = firstOf<HTMLElement>(canvasElement, '[aria-selected="true"]');
    await expect(row.getBoundingClientRect().height).toBe(34);
    const [sign, end] = ['enter', 'end'].map((name) =>
      firstOf<HTMLElement>(row, `[data-part="${name}"]`).getBoundingClientRect(),
    );
    const middle = (box?: DOMRect) => (box ? box.top + box.height / 2 : Number.NaN);
    await expect(Math.abs(middle(sign) - middle(end))).toBeLessThan(1.5);
  },
};

export const EndKeys = {
  args: fixtures.endKeys,
  tags: ['visual-narrow'],
  play: async ({ canvasElement }: Play) => {
    const layer = await opened(canvasElement);
    await expect(layer.scrollWidth).toBe(layer.clientWidth);
    await expect(marked(canvasElement)).toEqual(['Order 1042']);
    const end = within(firstOf<HTMLElement>(canvasElement, '[data-part="end-row"]'));
    const actions = end.getByRole('button', { name: /^Actions/ });
    await expect(actions).not.toHaveAttribute('aria-disabled');
    await userEvent.keyboard('{ArrowDown}{ArrowDown}');
    await expect(actions).toHaveAttribute('aria-disabled', 'true');
    await expect(menuOf(canvasElement)).not.toBeVisible();
    await userEvent.keyboard('{ArrowUp}{ArrowUp}');
    await userEvent.tab({ shift: true });
    await expect(within(layer).getByRole('button', { name: 'Close the search' })).toHaveFocus();
    await userEvent.tab();
    await userEvent.tab();
    await expect(actions).toHaveFocus();
    await userEvent.tab();
    await expect(end.getByRole('button', { name: /^Compose/ })).toHaveFocus();
    inputOf(canvasElement).focus();
  },
};

export const ActionsOpen = {
  args: fixtures.endKeys,
  play: async ({ canvasElement }: Play) => {
    const layer = await opened(canvasElement);
    const picked: unknown[] = [];
    canvasElement.addEventListener('chooseAction', (event) =>
      picked.push((event as CustomEvent).detail),
    );
    await userEvent.keyboard(altEnter);
    await expect(within(layer).getByRole('menuitem', { name: 'Copy the link' })).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    await expect(menuOf(canvasElement)).not.toBeVisible();
    await expect(layer.open).toBe(true);
    await expect(inputOf(canvasElement)).toHaveFocus();
    await expect(marked(canvasElement)).toEqual(['Order 1042']);
    await userEvent.keyboard(`${altEnter}{ArrowDown}{Enter}`);
    await expect(layer.open).toBe(false);
    await expect(picked).toEqual([{ action: 'assign', href: '/orders/1042' }]);
    await userEvent.keyboard(shortcut());
    await settled(layer);
    await userEvent.click(firstOf<HTMLElement>(layer, '[aria-selected="true"] + button'));
    await settled(menuOf(canvasElement));
    await expect(menuOf(canvasElement)).toBeVisible();
  },
};

export const ComposeKey = {
  args: fixtures.endKeys,
  tags: ['visual-none'],
  play: async ({ canvasElement }: Play) => {
    const layer = await opened(canvasElement);
    const sent: unknown[] = [];
    canvasElement.addEventListener('compose', (event) =>
      sent.push([(event as CustomEvent).detail, layer.open]),
    );
    await userEvent.keyboard('late orders');
    await userEvent.tab();
    await expect(sent).toEqual([[{ text: 'late orders' }, false]]);
  },
};

export const Marks = {
  args: fixtures.marks,
  play: async ({ canvasElement }: Play) => {
    await opened(canvasElement);
    const colours = [...canvasElement.querySelectorAll('[data-part="mark"]')].map(
      (mark) => getComputedStyle(mark).backgroundColor,
    );
    await expect(colours).toEqual([
      tokenRgb('--ui-color-agent-waiting-for-input'),
      tokenRgb('--ui-color-agent-error'),
      tokenRgb('--ui-color-agent-done'),
    ]);
    const first = within(canvasElement).getByRole('option', { name: /Order 1042/ });
    await expect(first).toHaveAccessibleName(/Order 1042 Needs an answer/);
    const list = within(canvasElement).getByRole('listbox');
    const before = markupOf(list);
    const root = firstOf<HTMLElement>(canvasElement, '[data-ui-search-dialog]');
    searchWindow.showResults(root, fixtures.marks?.groups ?? []);
    await expect(markupOf(list)).toEqual(before);
  },
};

const RESULT_KEYS = '[role="option"] > [data-part="keys"]:not([hidden])';

export const ResultKeys = {
  args: fixtures.resultKeys,
  play: async ({ canvasElement }: Play) => {
    await opened(canvasElement);
    const signs = [...canvasElement.querySelectorAll(RESULT_KEYS)].map((keys) =>
      [...keys.querySelectorAll('kbd')].map((key) => key.textContent),
    );
    await expect(signs).toEqual([[isMac() ? '⌘' : 'Ctrl', 'I'], ['F2']]);
    const row = within(canvasElement).getByRole('option', { name: /^New order$/ });
    await expect(row).toHaveAttribute('aria-keyshortcuts', 'Control+I Meta+I');
    for (let step = 0; step < 9 && row.ariaSelected !== 'true'; step += 1)
      await userEvent.keyboard('{ArrowDown}');
    await expect(row).toHaveAttribute('aria-selected', 'true');
    const key = firstOf<HTMLElement>(row, 'kbd');
    await waitFor(() => expect(getComputedStyle(key).color).toBe(tokenRgb('--ui-color-text')));
    const list = within(canvasElement).getByRole('listbox');
    const before = markupOf(list);
    const root = firstOf<HTMLElement>(canvasElement, '[data-ui-search-dialog]');
    searchWindow.showResults(root, fixtures.resultKeys?.groups ?? []);
    await expect(markupOf(list)).toEqual(before);
  },
};

export const Cut = {
  args: fixtures.cut,
  play: async ({ canvasElement }: Play) => {
    await opened(canvasElement);
    const note = firstOf<HTMLElement>(canvasElement, '[data-part="cut"]');
    await expect(note).toBeVisible();
    await expect(note).toHaveTextContent('6 of 128 results show. Write more to find the others.');
    await expect(getComputedStyle(note).color).toBe(tokenRgb('--ui-color-muted'));
    await userEvent.keyboard('up');
    await expect(note).not.toBeVisible();
    const root = firstOf<HTMLElement>(canvasElement, '[data-ui-search-dialog]');
    searchWindow.showResults(root, fixtures.cut?.groups ?? [], 'up', 6);
    await expect(note).not.toBeVisible();
    searchWindow.showResults(root, fixtures.cut?.groups ?? [], 'up', 40);
    await expect(note).toHaveTextContent('6 of 40 results show.');
  },
};

export const SlashTwice = {
  args: { ...fixtures.endKeys, slashKey: true },
  play: async ({ canvasElement }: Play) => {
    const layer = start(canvasElement);
    await userEvent.keyboard('/');
    await settled(layer);
    await expect(inputOf(canvasElement)).toHaveFocus();
    await userEvent.keyboard('/');
    await expect(within(canvasElement).getByRole('button', { name: 'All' })).toHaveFocus();
    await expect(inputOf(canvasElement)).toHaveValue('');
  },
};
