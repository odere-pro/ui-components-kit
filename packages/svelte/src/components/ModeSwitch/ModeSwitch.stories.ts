import { mode, modeSwitch } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent } from 'storybook/test';
import ModeSwitch from './ModeSwitch.svelte';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { stopComponentScripts } from '../../test/component-scripts.ts';

type Play = { canvasElement: HTMLElement };

const fixtures = modeSwitch.fixtures;
const button = (root: HTMLElement) => firstOf<HTMLButtonElement>(root, '.ui-mode-switch > button');
const status = (root: HTMLElement) => firstOf<HTMLElement>(root, '[role="status"] > span');

const fakeEnv = (): mode.ModeEnv => {
  const saved = new Map<string, string>();
  return {
    root: document.createElement('div'),
    query: {
      matches: false,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
    },
    storage: {
      getItem: (key) => saved.get(key) ?? null,
      setItem: (key, value) => void saved.set(key, value),
    },
  };
};

const bound = async (root: HTMLElement) => {
  stopComponentScripts();
  await expect(button(root).hidden).toBe(true);
  const env = fakeEnv();
  mode.bindModeSwitches(root, env, { frame: (run) => run() });
  const style = getComputedStyle(button(root));
  await expect(button(root).hidden).toBe(false);
  await expect(style.display).not.toBe('none');
  await expect(style.minHeight).toBe('34px');
  await expect(style.color).toBe(tokenRgb('--ui-color-text'));
  return env;
};

const switches = async (root: HTMLElement, key: string, light: string) => {
  const env = await bound(root);
  await userEvent.keyboard(key);
  await expect(env.root.dataset.mode).toBeUndefined();
  button(root).focus();
  await userEvent.keyboard(key);
  await expect(env.root.dataset.mode).toBe('light');
  await expect(button(root).textContent).toBe(light);
  await expect(status(root).textContent).toBe(light);
  await expect(button(root)).toHaveFocus();
};

export default {
  title: 'Components/Actions/ModeSwitch',
  id: 'components-modeswitch',
  component: ModeSwitch,
};

export const Default = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    await switches(canvasElement, 't', 'Light');
    await expect(button(canvasElement).getAttribute('aria-label')).toBe(
      'Light: Switch to dark mode',
    );
    await userEvent.click(button(canvasElement));
    await expect(button(canvasElement).textContent).toBe('Dark');
    await expect(getComputedStyle(button(canvasElement)).outlineColor).toBe(
      tokenRgb('--ui-color-focus'),
    );
  },
};

export const Shortcut = {
  args: fixtures.shortcut,
  play: async ({ canvasElement }: Play) => {
    await expect(button(canvasElement).getAttribute('aria-keyshortcuts')).toBe('M');
    await switches(canvasElement, 'm', 'Light');
  },
};

export const Long = {
  args: fixtures.long,
  play: async ({ canvasElement }: Play) => {
    await bound(canvasElement);
    canvasElement.style.inlineSize = '320px';
    await expect(button(canvasElement).getBoundingClientRect().width).toBeLessThanOrEqual(320);
    await expect(button(canvasElement).textContent).toBe('Use the dark mode');
  },
};
