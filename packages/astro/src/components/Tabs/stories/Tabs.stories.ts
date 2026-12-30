import { tabList, tabs } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent, waitFor } from 'storybook/test';
import TabsPage from './TabsPage.astro';
import { closeTabs } from './close-tabs.ts';
import { firstOf, ruleOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { mediaRuleOf } from '@odere-pro/ui-components-kit-test-kit/motion.ts';
import { focusRing } from '@odere-pro/ui-components-kit-test-kit/nav-page.ts';
import { stopComponentScripts } from '../../../test/component-scripts.ts';

type Play = { canvasElement: HTMLElement };

const { fixtures } = tabs;
const rowOf = (canvas: HTMLElement) => firstOf<HTMLElement>(canvas, '[data-part="row"]');
const tabsOf = (canvas: HTMLElement) => [
  ...canvas.querySelectorAll<HTMLElement>('[data-part="tab"]'),
];
const currentOf = (canvas: HTMLElement) =>
  firstOf<HTMLElement>(canvas, ':is([aria-selected="true"], [aria-current="page"])');
const panelsOf = (canvas: HTMLElement) =>
  tabsOf(canvas).map((tab) =>
    firstOf<HTMLElement>(canvas, `[id="${String(tab.getAttribute('aria-controls'))}"]`),
  );
const shownIn = (canvas: HTMLElement) =>
  panelsOf(canvas)
    .filter((panel) => panel.checkVisibility())
    .map(({ id }) => id);
const labelsOf = (canvas: HTMLElement) =>
  tabsOf(canvas).map((tab) => firstOf(tab, 'span').textContent?.trim());

const looks = async (canvas: HTMLElement) => {
  const current = currentOf(canvas);
  const other = tabsOf(canvas).find((tab) => tab !== current) as HTMLElement;
  for (const [tab, colour] of [
    [current, '--ui-color-text'],
    [other, '--ui-color-muted'],
  ] as const) {
    const style = getComputedStyle(tab);
    await waitFor(() => expect(style.color).toBe(tokenRgb(colour)));
    await expect(style.fontSize).toBe('13px');
    await expect(style.textTransform).toBe('uppercase');
    await expect(style.backgroundColor).toBe('rgba(0, 0, 0, 0)');
    await expect(tab.getBoundingClientRect().height).toBe(34);
  }
  const line = getComputedStyle(current.parentElement as HTMLElement, '::after');
  await expect(line.borderBlockEndWidth).toBe('1px');
  await expect(line.borderBlockEndColor).toBe(tokenRgb('--ui-color-strong'));
  await expect(getComputedStyle(other.parentElement as HTMLElement, '::after').content).toBe(
    'none',
  );
};

const bind = (canvas: HTMLElement) => {
  stopComponentScripts();
  closeTabs(canvas);
  tabList.bindEachTabs(canvas);
};

export default {
  title: 'Components/Actions/Tabs',
  id: 'components-tabs',
  component: TabsPage,
};

export const Default = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    stopComponentScripts();
    const first = [rowOf(canvasElement).checkVisibility(), shownIn(canvasElement).length];
    bind(canvasElement);
    await expect(first).toEqual([false, 3]);
    await expect(rowOf(canvasElement)).toHaveAccessibleName('Views of the product');
    await expect(shownIn(canvasElement)).toEqual(['product-facts']);
    await expect(panelsOf(canvasElement)[0]).toHaveAccessibleName('Facts');
    await looks(canvasElement);
    const hover = ruleOf('.ui-tabs > [data-part="row"] > [data-part="item"]:hover');
    await expect(hover.background).toBe('var(--ui-color-fill-quiet)');
    const still = mediaRuleOf('prefers-reduced-motion: reduce', '.ui-tabs > [data-part="row"]');
    await expect(still.scrollBehavior).toBe('auto');
  },
};

export const Links = {
  args: fixtures.links,
  play: async ({ canvasElement }: Play) => {
    bind(canvasElement);
    await expect(canvasElement.querySelector('[role="tab"], [role="tablist"]')).toBeNull();
    const current = canvasElement.querySelectorAll('[aria-current]');
    await expect([...current].map((link) => link.getAttribute('href'))).toEqual(['#team']);
    await expect(firstOf(canvasElement, 'nav')).toHaveAccessibleName('Pages of the settings');
    await looks(canvasElement);
    for (const link of tabsOf(canvasElement)) {
      await userEvent.tab();
      await focusRing(link);
    }
    await userEvent.keyboard('{ArrowLeft}');
    await expect(tabsOf(canvasElement)[2]).toHaveFocus();
  },
};

export const Closable = {
  args: fixtures.closable,
  play: async ({ canvasElement }: Play) => {
    bind(canvasElement);
    await looks(canvasElement);
    const current = currentOf(canvasElement);
    await expect(current).toHaveAccessibleName('Prices');
    await expect(current).toHaveAccessibleDescription('Press Delete to close');
    const close = firstOf<HTMLElement>(current.parentElement as HTMLElement, '[data-part="close"]');
    await expect(close).toBeVisible();
    await expect(close.title).toBe('Close the file');
    await expect(close.getBoundingClientRect().width).toBe(24);
    await expect(close.getBoundingClientRect().height).toBeGreaterThanOrEqual(24);
    await expect(canvasElement.querySelectorAll('[data-part="close"]')).toHaveLength(3);
    await expect(getComputedStyle(firstOf(current, 'svg')).width).toBe('16px');
  },
};

export const Counts = {
  args: fixtures.counts,
  play: async ({ canvasElement }: Play) => {
    bind(canvasElement);
    await looks(canvasElement);
    await expect(currentOf(canvasElement)).toHaveAccessibleName('Stock 3');
    const count = firstOf<HTMLElement>(canvasElement, '[data-part="count"]');
    await expect(getComputedStyle(count).color).toBe(tokenRgb('--ui-color-muted'));
    const label = firstOf<HTMLElement>(currentOf(canvasElement), 'span');
    const gap = count.getBoundingClientRect().left - label.getBoundingClientRect().right;
    await expect(Math.round(gap)).toBe(5);
  },
};

export const Many = {
  args: fixtures.many,
  tags: ['visual-narrow'],
  play: async ({ canvasElement }: Play) => {
    bind(canvasElement);
    canvasElement.style.inlineSize = '320px';
    const row = rowOf(canvasElement);
    row.style.scrollBehavior = 'auto';
    const label = firstOf<HTMLElement>(currentOf(canvasElement), 'span');
    await expect(getComputedStyle(label).textOverflow).toBe('ellipsis');
    await expect(label.getBoundingClientRect().width).toBe(144);
    await expect(label.title).toBe('Orders of each store in March');
    const isInView = (tab: HTMLElement) => {
      const [view, box] = [row.getBoundingClientRect(), tab.getBoundingClientRect()];
      return box.left >= view.left - 0.5 && box.right <= view.right + 0.5;
    };
    await waitFor(() => expect(isInView(currentOf(canvasElement))).toBe(true));
    await expect(row.dataset.uiMore).toBe('left right');
    currentOf(canvasElement).focus();
    await userEvent.keyboard('{Home}');
    for (const tab of tabsOf(canvasElement)) {
      await expect(tab).toHaveFocus();
      await expect(isInView(tab)).toBe(true);
      await userEvent.keyboard('{ArrowRight}');
    }
    await waitFor(() => expect(row.dataset.uiMore).toBe('right'));
    await expect(canvasElement.scrollWidth).toBeLessThanOrEqual(canvasElement.clientWidth);
    row.style.removeProperty('scroll-behavior');
    canvasElement.style.removeProperty('inline-size');
  },
};

export const Keyboard = {
  args: fixtures.closable,
  play: async ({ canvasElement }: Play) => {
    bind(canvasElement);
    const sent: unknown[] = [];
    const hear = ({ type, detail }: Event & { detail?: { value: string } }) =>
      sent.push([type, detail?.value]);
    for (const type of ['chooseTab', 'closeTab']) canvasElement.addEventListener(type, hear);
    await userEvent.tab();
    await focusRing(currentOf(canvasElement));
    await userEvent.tab();
    await expect(panelsOf(canvasElement)[1]).toHaveFocus();
    await userEvent.tab({ shift: true });
    await userEvent.keyboard('{Home}');
    await expect(shownIn(canvasElement)).toEqual(['file-orders']);
    await userEvent.keyboard('{Delete}{ArrowLeft}');
    await expect(shownIn(canvasElement)).toEqual(['file-returns']);
    await userEvent.keyboard('{ArrowRight}{End}{Home}{ArrowRight}');
    await expect(shownIn(canvasElement)).toEqual(['file-prices']);
    sent.length = 0;
    await userEvent.keyboard('{Delete}');
    await waitFor(() => expect(labelsOf(canvasElement)).toEqual(['Orders', 'Stores', 'Returns']));
    await waitFor(() => expect(tabsOf(canvasElement)[1]).toHaveFocus());
    await expect(shownIn(canvasElement)).toEqual(['file-stores']);
    await expect(sent).toEqual([['closeTab', 'prices']]);
    for (const type of ['chooseTab', 'closeTab']) canvasElement.removeEventListener(type, hear);
  },
};

export const CloseLast = {
  args: {
    label: 'Open files',
    items: [{ value: 'prices', label: 'Prices', panel: 'file-prices', closable: true }],
    closeHint: 'Press Delete to close',
    action: 'Open a file',
  },
  play: async ({ canvasElement }: Play) => {
    bind(canvasElement);
    await userEvent.click(tabsOf(canvasElement)[0] as HTMLElement);
    await userEvent.keyboard('{Delete}');
    const button = firstOf<HTMLElement>(canvasElement, '[data-part="actions"] > button');
    await waitFor(() => expect(button).toHaveFocus());
    await expect(rowOf(canvasElement)).not.toBeVisible();
  },
};

export const Refused = {
  args: { ...fixtures.closable, refuses: true },
  play: async ({ canvasElement }: Play) => {
    bind(canvasElement);
    await userEvent.click(currentOf(canvasElement));
    await userEvent.keyboard('{Delete}');
    const close = (currentOf(canvasElement).parentElement as HTMLElement).lastElementChild;
    await userEvent.click(close as HTMLElement);
    await expect(labelsOf(canvasElement)).toEqual(['Orders', 'Prices', 'Stores', 'Returns']);
    await expect(currentOf(canvasElement)).toHaveFocus();
    await expect(shownIn(canvasElement)).toEqual(['file-prices']);
  },
};
