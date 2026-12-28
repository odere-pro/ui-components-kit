import { kbd, keySigns } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent } from 'storybook/test';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { startComponentScripts, stopComponentScripts } from '../../test/component-scripts.ts';
import Kbd from './Kbd.svelte';

type Play = { canvasElement: HTMLElement };

const { fixtures } = kbd;
const rootOf = (canvas: HTMLElement) => firstOf<HTMLElement>(canvas, '.ui-kbd');
const setsOf = (canvas: HTMLElement) => [
  ...canvas.querySelectorAll<HTMLElement>('.ui-kbd > [data-part="keys"]'),
];

const shown = (canvas: HTMLElement) =>
  setsOf(canvas)
    .filter((set) => getComputedStyle(set).display !== 'none')
    .map((set) => ({
      signs: [...set.querySelectorAll('kbd')].map((sign) => sign.textContent),
      words: set.querySelector('.ui-visually-hidden')?.textContent,
    }));

const shownOn = (canvas: HTMLElement, platform: string) => {
  Object.defineProperty(navigator, 'platform', { configurable: true, get: () => platform });
  try {
    const stop = keySigns.bindKbds(canvas);
    const result = shown(canvas);
    stop();
    return result;
  } finally {
    Reflect.deleteProperty(navigator, 'platform');
  }
};

const passedOver = async (canvas: HTMLElement) => {
  await userEvent.tab();
  await expect(rootOf(canvas).contains(document.activeElement)).toBe(false);
  await expect(rootOf(canvas).querySelectorAll('[tabindex], a, button')).toHaveLength(0);
};

const looks = async (canvas: HTMLElement) => {
  const sign = firstOf<HTMLElement>(canvas, '.ui-kbd kbd');
  const style = getComputedStyle(sign);
  const box = sign.getBoundingClientRect();
  await expect(box.height).toBe(21);
  await expect(box.width).toBeGreaterThanOrEqual(21);
  await expect(style.borderTopWidth).toBe('1px');
  await expect(style.borderTopColor).toBe(tokenRgb('--ui-color-line'));
  await expect(style.borderTopLeftRadius).toBe('5px');
  await expect(style.color).toBe(tokenRgb('--ui-color-muted'));
  await expect(style.backgroundColor).toBe('rgba(0, 0, 0, 0)');
  await expect(style.fontSize).toBe('13px');
};

export default {
  title: 'Components/Text/Kbd',
  id: 'components-kbd',
  component: Kbd,
};

export const Default = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    await looks(canvasElement);
    await expect(shown(canvasElement)).toEqual([{ signs: ['Ctrl', 'K'], words: 'Control K' }]);
    await passedOver(canvasElement);
  },
};

export const Mac = {
  args: fixtures.mac,
  play: async ({ canvasElement }: Play) => {
    stopComponentScripts();
    await expect(shownOn(canvasElement, 'MacIntel')).toEqual([
      { signs: ['⌘', 'K'], words: 'Command K' },
    ]);
    await expect(shownOn(canvasElement, 'Win32')).toEqual([
      { signs: ['Ctrl', 'K'], words: 'Control K' },
    ]);
    await expect(setsOf(canvasElement).map((set) => getComputedStyle(set).display)).toEqual([
      'flex',
      'none',
    ]);
    await looks(canvasElement);
    await passedOver(canvasElement);
    startComponentScripts();
  },
};

export const OneKey = {
  args: fixtures.oneKey,
  play: async ({ canvasElement }: Play) => {
    await looks(canvasElement);
    await expect(shown(canvasElement)).toEqual([{ signs: ['Esc'], words: 'Escape' }]);
    await passedOver(canvasElement);
  },
};

export const Sequence = {
  args: fixtures.sequence,
  play: async ({ canvasElement }: Play) => {
    await looks(canvasElement);
    const join = firstOf<HTMLElement>(canvasElement, '[data-part="join"]');
    await expect(join.textContent).toBe('then');
    const [first, second] = [...canvasElement.querySelectorAll('kbd')].map((sign) =>
      sign.getBoundingClientRect(),
    );
    const box = join.getBoundingClientRect();
    await expect(Math.round(box.left - (first?.right ?? 0))).toBe(5);
    await expect(Math.round((second?.left ?? 0) - box.right)).toBe(5);
    await expect(first?.top).toBe(second?.top);
    await passedOver(canvasElement);
  },
};
