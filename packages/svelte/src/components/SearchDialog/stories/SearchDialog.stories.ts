import { searchDialog, searchWindow } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { firstOf, tokenOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { settled } from '@odere-pro/ui-components-kit-test-kit/wait.ts';
import { stopComponentScripts } from '../../../test/component-scripts.ts';
import SearchDialog from '../SearchDialog.svelte';

type Play = { canvasElement: HTMLElement };

const { fixtures } = searchDialog;
const isMac = () => /mac|iphone|ipad/i.test(navigator.platform);
const shortcut = () => (isMac() ? '{Meta>}k{/Meta}' : '{Control>}k{/Control}');

const rootOf = (canvas: HTMLElement) => firstOf<HTMLElement>(canvas, '[data-ui-search-dialog]');
const layerOf = (canvas: HTMLElement) => firstOf<HTMLDialogElement>(canvas, 'dialog');
const part = (canvas: HTMLElement, name: string) =>
  firstOf<HTMLElement>(canvas, `[data-part="${name}"]`);
const inputOf = (canvas: HTMLElement) => within(canvas).getByRole('combobox');
const chip = (canvas: HTMLElement, name: string) =>
  within(canvas).getByRole('button', { name, pressed: name === 'All' });
const results = (canvas: HTMLElement) =>
  within(canvas)
    .queryAllByRole('option')
    .map((option) => firstOf<HTMLElement>(option, '[data-part="name"]').textContent);
const marked = (canvas: HTMLElement) =>
  [...canvas.querySelectorAll<HTMLElement>('[role="option"][aria-selected="true"]')].map(
    (option) => firstOf<HTMLElement>(option, '[data-part="name"]').textContent,
  );
const heard = (canvas: HTMLElement, text: string) =>
  waitFor(() => expect(firstOf<HTMLElement>(canvas, '[role="status"]').textContent).toBe(text));

const start = (canvas: HTMLElement) => {
  stopComponentScripts();
  canvas.style.minBlockSize = '868px';
  searchWindow.bindSearchDialogs(canvas);
  return rootOf(canvas);
};

const opened = async (canvas: HTMLElement) => {
  start(canvas);
  await userEvent.click(firstOf<HTMLElement>(canvas, '[data-ui-search-dialog] > button'));
  const layer = layerOf(canvas);
  await expect(layer.matches(':modal')).toBe(true);
  await settled(layer);
  return layer;
};

export default {
  title: 'Compositions/Overlays/SearchDialog (command palette)',
  id: 'components-searchdialog',
  component: SearchDialog,
  parameters: {
    docs: {
      description: {
        component:
          'Press Cmd+K on a Mac and Ctrl+K elsewhere. Storybook uses the same keys for its own search. Click in the canvas first, so that it has the focus, or open the story alone in a new tab.',
      },
    },
  },
};

export const Default = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    const layer = await opened(canvasElement);
    const style = getComputedStyle(layer);
    await expect(style.backgroundColor).toBe(tokenRgb('--ui-color-surface'));
    await expect(style.borderTopLeftRadius).toBe('21px');
    await expect(getComputedStyle(document.documentElement).overflow).toBe('hidden');
    await expect(layer).toHaveAccessibleName('Search the shop');
    const input = inputOf(canvasElement);
    await expect(input).toHaveFocus();
    await expect(input).toHaveAccessibleName('Search orders, stores and reports');
    await expect(input).toHaveAttribute('aria-expanded', 'true');
    const ring = getComputedStyle(part(canvasElement, 'field'));
    await expect(ring.outlineColor).toBe(tokenRgb('--ui-color-focus'));
    await expect(results(canvasElement)).toHaveLength(6);
    await expect(marked(canvasElement)).toEqual([]);
    const field = part(canvasElement, 'field').getBoundingClientRect();
    const row = part(canvasElement, 'result').getBoundingClientRect();
    await expect(field.height).toBe(34);
    await expect(row.height).toBe(34);
    await expect(row.left + 8).toBe(field.left);
    const name = getComputedStyle(part(canvasElement, 'name'));
    await expect(name.fontSize).toBe(tokenOf('--ui-type-body-size'));
  },
};

export const ResultIcons = {
  args: {
    ...fixtures.default,
    groups: fixtures.default.groups.map(({ label, items }, index) => ({
      label,
      items: items.map((item) => ({ ...item, icon: ['document', 'home', 'add'][index] ?? 'add' })),
    })),
  },
  play: async ({ canvasElement }: Play) => {
    await opened(canvasElement);
    const kinds = [...canvasElement.querySelectorAll('[data-part="group"]')].map((group) => {
      const drawings = [...group.querySelectorAll('[role="option"] > svg')];
      return [...new Set(drawings.map((drawing) => drawing.innerHTML))];
    });
    await expect(kinds.map((drawings) => drawings.length)).toEqual([1, 1, 1]);
    await expect(new Set(kinds.flatMap((drawings) => drawings)).size).toBe(3);
  },
};

export const Closed = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    const root = start(canvasElement);
    const button = within(root).getByRole('button', { name: 'Search the shop' });
    await expect(button).toBeVisible();
    await expect(button).toHaveAttribute('aria-keyshortcuts', isMac() ? 'Meta+K' : 'Control+K');
    const caps = [...button.querySelectorAll('kbd')].filter((cap) => !cap.hidden);
    await expect(caps.map((cap) => cap.textContent)).toEqual([isMac() ? '⌘' : 'Ctrl', 'K']);
    await expect(layerOf(canvasElement)).not.toBeVisible();
    canvasElement.style.minBlockSize = '';
  },
};

export const Typed = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    const layer = await opened(canvasElement);
    const top = layer.getBoundingClientRect().top;
    await userEvent.type(inputOf(canvasElement), 'sodermalm');
    await expect(results(canvasElement)).toEqual(['Order 1042', 'Södermalm']);
    await expect(marked(canvasElement)).toEqual(['Order 1042']);
    await heard(canvasElement, 'Results: 2');
    await expect(layer.getBoundingClientRect().top).toBe(top);
    const row = getComputedStyle(firstOf<HTMLElement>(canvasElement, '[aria-selected="true"]'));
    await expect(row.outlineColor).toBe(tokenRgb('--ui-color-focus'));
    await expect(row.outlineStyle).toBe('solid');
    await expect(getComputedStyle(part(canvasElement, 'field')).outlineStyle).toBe('none');
  },
};

export const FilterOn = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    await opened(canvasElement);
    await userEvent.click(chip(canvasElement, 'Stores'));
    await expect(results(canvasElement)).toEqual(['Södermalm', 'Uppsala']);
    await heard(canvasElement, 'Results: 2');
    const pressed = within(canvasElement).getAllByRole('button', { pressed: true });
    await expect(pressed.map((button) => button.textContent?.trim())).toEqual(['Stores']);
  },
};

export const NothingFound = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    await opened(canvasElement);
    await userEvent.type(inputOf(canvasElement), 'umbrella');
    await expect(results(canvasElement)).toEqual([]);
    await expect(part(canvasElement, 'message')).toBeVisible();
    await expect(inputOf(canvasElement)).toHaveAttribute('aria-expanded', 'false');
    await heard(canvasElement, fixtures.default.emptyText);
  },
};

export const Loading = {
  args: fixtures.loading,
  play: async ({ canvasElement }: Play) => {
    await opened(canvasElement);
    await expect(part(canvasElement, 'message')).toHaveTextContent('Loading the results');
    await expect(part(canvasElement, 'message')).toBeVisible();
  },
};

export const Remote = {
  args: fixtures.remote,
  play: async ({ canvasElement }: Play) => {
    const root = rootOf(canvasElement);
    const asked: unknown[] = [];
    const listen = (event: Event) => asked.push((event as CustomEvent).detail);
    await opened(canvasElement);
    canvasElement.addEventListener('searchText', listen);
    const input = inputOf(canvasElement);
    await userEvent.type(input, 'up');
    await expect(asked.at(-1)).toEqual({ text: 'up', filter: '' });
    await heard(canvasElement, 'Loading the results');
    const items = [{ label: 'Uppsala', href: '/stores/9', icon: 'home', context: 'Store 9' }];
    searchWindow.showResults(root, [{ label: 'Old', items: [] }], 'u');
    await expect(part(canvasElement, 'message')).toHaveTextContent('Loading the results');
    searchWindow.showResults(root, [{ label: 'Stores', items }], 'up');
    await expect(results(canvasElement)).toEqual(['Uppsala']);
    await expect(part(canvasElement, 'result').querySelector('svg')).not.toBeNull();
    await heard(canvasElement, 'Results: 1');
    canvasElement.removeEventListener('searchText', listen);
  },
};

export const SameMarkup = {
  args: fixtures.default,
  tags: ['visual-none'],
  play: async ({ canvasElement }: Play) => {
    const root = rootOf(canvasElement);
    await opened(canvasElement);
    const list = part(canvasElement, 'results');
    const markup = () => {
      const copy = list.cloneNode(true) as HTMLElement;
      for (const element of copy.querySelectorAll('*'))
        for (const { name } of [...element.attributes])
          if (name === 'id' || name.startsWith('data-astro')) element.removeAttribute(name);
      return [...copy.querySelectorAll('[role]')].map((element) => [
        element.tagName,
        element.textContent?.replace(/\s+/g, ' ').trim(),
        ...[...element.attributes].map(({ name, value }) => `${name}=${value}`).sort(),
        element.querySelectorAll('svg').length,
      ]);
    };
    const before = markup();
    searchWindow.showResults(root, fixtures.default.groups);
    await expect(markup()).toEqual(before);
  },
};

export const Long = {
  args: fixtures.long,
  tags: ['visual-narrow'],
  play: async ({ canvasElement }: Play) => {
    const layer = await opened(canvasElement);
    await expect(layer.scrollWidth).toBe(layer.clientWidth);
    const list = part(canvasElement, 'results');
    await expect(list.scrollWidth).toBe(list.clientWidth);
  },
};

export const OnlyResults = {
  args: fixtures.onlyResults,
  play: async ({ canvasElement }: Play) => {
    const root = rootOf(canvasElement);
    const link = firstOf<HTMLAnchorElement>(root, ':scope > a');
    await opened(canvasElement);
    await expect(link.hidden).toBe(true);
    const button = firstOf<HTMLElement>(root, ':scope > button');
    await expect(button).not.toHaveAttribute('aria-keyshortcuts');
    await expect(results(canvasElement)).toEqual(['Orders', 'Stores', 'Reports']);
  },
};

export const Keyboard = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    const root = start(canvasElement);
    const layer = layerOf(canvasElement);
    const chosen: unknown[] = [];
    root.addEventListener('choose', (event) => chosen.push((event as CustomEvent).detail));
    const button = firstOf<HTMLElement>(root, ':scope > button');
    button.focus();
    await userEvent.keyboard(shortcut());
    await settled(layer);
    await userEvent.keyboard('{ArrowUp}');
    await expect(marked(canvasElement)).toEqual(['New order']);
    await userEvent.keyboard('{Enter}');
    await expect(chosen).toEqual([{ value: 'new-order' }]);
    await expect(layer.open).toBe(false);
    await expect(button).toHaveFocus();
    await userEvent.keyboard(shortcut());
    await settled(layer);
    await userEvent.keyboard('uppsala');
    await userEvent.keyboard(shortcut());
    await expect(layer.open).toBe(false);
    await userEvent.keyboard(shortcut());
    await settled(layer);
    await expect(inputOf(canvasElement)).toHaveValue('uppsala');
    await expect(marked(canvasElement)).toEqual(['Order 1039']);
    await userEvent.tab();
    await expect(within(layer).getByRole('button', { name: 'Close the search' })).toHaveFocus();
    await userEvent.tab();
    await userEvent.keyboard('{ArrowRight}{ArrowRight}');
    await expect(chip(canvasElement, 'Stores')).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(results(canvasElement)).toEqual(['Uppsala']);
    await userEvent.keyboard('{ArrowDown}');
    await expect(inputOf(canvasElement)).toHaveFocus();
    await expect(marked(canvasElement)).toEqual(['Uppsala']);
  },
};
