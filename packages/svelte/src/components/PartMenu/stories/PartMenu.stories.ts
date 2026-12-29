import { partMenu } from '@odere-pro/ui-components-kit-core';
import { expect, waitFor } from 'storybook/test';
import PartMenu from '../PartMenu.svelte';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { printOn } from '@odere-pro/ui-components-kit-test-kit/colour.ts';
import { gapBetween, reflowsAt } from '@odere-pro/ui-components-kit-test-kit/layout.ts';
import { mediaRuleOf } from '@odere-pro/ui-components-kit-test-kit/motion.ts';
import { looksQuiet } from '@odere-pro/ui-components-kit-test-kit/toggle.ts';

type Play = { canvasElement: HTMLElement };

const { fixtures } = partMenu;
const partsOf = (canvas: HTMLElement) => ({
  root: firstOf<HTMLDetailsElement>(canvas, 'details'),
  trigger: firstOf<HTMLElement>(canvas, 'summary'),
  nav: firstOf<HTMLElement>(canvas, 'nav'),
});

export default {
  title: 'Compositions/Navigation/PartMenu',
  id: 'components-partmenu',
  component: PartMenu,
};

export const Default = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    const { root, trigger, nav } = partsOf(canvasElement);
    await expect(root.open).toBe(false);
    await expect(nav.checkVisibility()).toBe(false);
    await expect(trigger).toHaveTextContent('On this page');
    await expect(looksQuiet(trigger)).toBe(true);
    await expect(trigger.getBoundingClientRect().height).toBe(34);
    const touch = mediaRuleOf('pointer: coarse', '.ui-part-menu li > .ui-link');
    await expect(touch.getPropertyValue('padding-block')).toBe(
      'calc((var(--ui-height-large) - 1lh) / 2)',
    );
    printOn(canvasElement);
    await expect(root.checkVisibility()).toBe(false);
    delete canvasElement.dataset.mode;
    canvasElement.style.removeProperty('background');
  },
};

export const Levels = {
  args: fixtures.levels,
  play: async ({ canvasElement }: Play) => {
    const { trigger, nav } = partsOf(canvasElement);
    trigger.click();
    await waitFor(() =>
      expect(getComputedStyle(trigger).backgroundColor).toBe(tokenRgb('--ui-color-text')),
    );
    await expect(nav).toHaveAccessibleName('On this page: Start');
    await expect(gapBetween(trigger, nav)).toBe(13);
    const rows = [...nav.querySelectorAll('a')].map((link) => link.getBoundingClientRect());
    await expect(rows).toHaveLength(5);
    for (const [at, row] of rows.entries())
      await expect([row.height, row.top - (rows[0]?.top ?? 0)]).toEqual([34, 34 * at]);
    const starts = rows.map((row) => Math.round(row.left - nav.getBoundingClientRect().left));
    await expect(starts).toEqual([0, 0, 13, 13, 0]);
    await reflowsAt(canvasElement, 320);
    canvasElement.style.removeProperty('inline-size');
  },
};
