import { kicker } from '@odere-pro/ui-components-kit-core';
import { expect } from 'storybook/test';
import Kicker from './Kicker.svelte';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';

type Play = { canvasElement: HTMLElement };

const fixtures = kicker.fixtures;
const box = (root: HTMLElement) => firstOf<HTMLParagraphElement>(root, 'p.ui-kicker');

const label = async ({ canvasElement }: Play) => {
  const style = getComputedStyle(box(canvasElement));
  await expect(style.fontSize).toBe('13px');
  await expect(style.fontWeight).toBe('500');
  await expect(style.lineHeight).toBe('21px');
  await expect(style.letterSpacing).toBe('1.04px');
  await expect(style.textTransform).toBe('uppercase');
  await expect(style.fontFamily).toMatch(/^Geist\b/);
  await expect(style.color).toBe(tokenRgb('--ui-color-muted'));
  await expect(style.marginTop).toBe('0px');
  await expect(style.marginBottom).toBe('0px');
};

export default {
  title: 'Components/Text/Kicker',
  id: 'components-kicker',
  component: Kicker,
};

export const Default = {
  args: fixtures.default,
  play: async (play: Play) => {
    await label(play);
    await expect(box(play.canvasElement).textContent).toBe('Part 1');
  },
};

export const Long = {
  args: fixtures.long,
  play: async (play: Play) => {
    await label(play);
    play.canvasElement.style.inlineSize = '320px';
    const rect = box(play.canvasElement).getBoundingClientRect();
    await expect(rect.width).toBeLessThanOrEqual(320);
    await expect(rect.height).toBeGreaterThan(21);
  },
};
