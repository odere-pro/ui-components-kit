import { lead } from '@odere-pro/ui-components-kit-core';
import { expect } from 'storybook/test';
import Lead from '../Lead.svelte';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';

type Play = { canvasElement: HTMLElement };

const fixtures = lead.fixtures;
const box = (root: HTMLElement) => firstOf<HTMLParagraphElement>(root, 'p.ui-lead');

const role = async ({ canvasElement }: Play) => {
  const style = getComputedStyle(box(canvasElement));
  await expect(style.fontSize).toBe('26px');
  await expect(style.fontWeight).toBe('300');
  await expect(style.lineHeight).toBe('42px');
  await expect(Number.parseFloat(style.letterSpacing) || 0).toBe(0);
  await expect(style.fontFamily).toMatch(/^Geist\b/);
  await expect(style.color).toBe(tokenRgb('--ui-color-muted'));
  await expect(style.marginTop).toBe('0px');
  await expect(style.marginBottom).toBe('0px');
};

export default {
  title: 'Components/Text/Lead',
  id: 'components-lead',
  component: Lead,
};

export const Default = { args: fixtures.default, play: role };

export const OnMesh = { args: fixtures.onMesh, play: role };

export const Long = {
  args: fixtures.long,
  play: async (play: Play) => {
    await role(play);
    play.canvasElement.style.inlineSize = '320px';
    const rect = box(play.canvasElement).getBoundingClientRect();
    await expect(rect.width).toBeLessThanOrEqual(320);
    await expect(rect.height).toBeGreaterThan(42);
  },
};
