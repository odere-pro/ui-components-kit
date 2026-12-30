import { mode, modeSwitch } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import ModeSwitch from './ModeSwitch.svelte';
import { colourOf } from '@odere-pro/ui-components-kit-test-kit/colour.ts';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { stopComponentScripts } from '../../test/component-scripts.ts';

type Play = { canvasElement: HTMLElement };

const fixtures = modeSwitch.fixtures;
const button = (root: HTMLElement) => firstOf<HTMLButtonElement>(root, '.ui-mode-switch > button');

const pageMode = (): mode.Mode =>
  mode.currentMode(
    document.documentElement,
    window.matchMedia('(prefers-color-scheme: light)').matches,
  );

const fakeEnv = (): mode.ModeEnv => {
  const saved = new Map<string, string>();
  return {
    root: document.createElement('div'),
    query: {
      matches: pageMode() === 'light',
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
    },
    storage: {
      getItem: (key) => saved.get(key) ?? null,
      setItem: (key, value) => void saved.set(key, value),
    },
  };
};

const shownIcons = (root: HTMLElement) =>
  [...button(root).querySelectorAll('svg')].map(
    (icon) => getComputedStyle(icon).display !== 'none',
  );

const shows = async (root: HTMLElement, current: mode.Mode) => {
  const dark = current === 'dark';
  await expect(button(root).getAttribute('aria-pressed')).toBe(String(dark));
  await expect(shownIcons(root)).toEqual([dark, !dark]);
  await waitFor(() =>
    expect(getComputedStyle(button(root)).color).toBe(tokenRgb('--ui-color-text')),
  );
};

const bound = async (root: HTMLElement) => {
  stopComponentScripts();
  await expect(button(root).hidden).toBe(true);
  const env = fakeEnv();
  mode.bindModeSwitches(root, env);
  const { width, height } = button(root).getBoundingClientRect();
  await expect(button(root).hidden).toBe(false);
  await expect([width, height]).toEqual([34, 34]);
  await shows(root, pageMode());
  await waitFor(() =>
    expect(getComputedStyle(button(root)).backgroundColor).toBe(
      colourOf(root, '--ui-color-fill-quiet'),
    ),
  );
  return env;
};

const switches = async (root: HTMLElement, key: string) => {
  const env = await bound(root);
  const next = mode.nextMode(pageMode());
  await userEvent.keyboard(key);
  await expect(env.root.dataset.mode).toBeUndefined();
  button(root).focus();
  await userEvent.keyboard(key);
  await expect(env.root.dataset.mode).toBe(next);
  await shows(root, next);
  await expect(within(root).getByRole('button', { name: 'Dark mode' })).toHaveFocus();
};

export default {
  title: 'Components/Actions/ModeSwitch',
  id: 'components-modeswitch',
  component: ModeSwitch,
};

export const Default = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    await switches(canvasElement, 't');
    await userEvent.click(button(canvasElement));
    await shows(canvasElement, pageMode());
    await expect(getComputedStyle(button(canvasElement)).outlineColor).toBe(
      tokenRgb('--ui-color-focus'),
    );
  },
};

export const Shortcut = {
  args: fixtures.shortcut,
  play: async ({ canvasElement }: Play) => {
    await expect(button(canvasElement).getAttribute('aria-keyshortcuts')).toBe('M');
    await switches(canvasElement, 'm');
  },
};

export const Long = {
  args: fixtures.long,
  play: async ({ canvasElement }: Play) => {
    await bound(canvasElement);
    await expect(
      within(canvasElement).getByRole('button', { name: 'Show the full site in the dark mode' }),
    ).toBeVisible();
  },
};
