import { statusBar, statusItems } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent, waitFor } from 'storybook/test';
import StatusBar from '../StatusBar.svelte';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { reflowsAt } from '@odere-pro/ui-components-kit-test-kit/layout.ts';
import { focusRing } from '@odere-pro/ui-components-kit-test-kit/nav-page.ts';
import { fillsWithInk } from '@odere-pro/ui-components-kit-test-kit/toggle.ts';
import { stopComponentScripts } from '../../../test/component-scripts.ts';

type Play = { canvasElement: HTMLElement };

const { fixtures } = statusBar;
const itemsOf = (canvas: HTMLElement) => [
  ...canvas.querySelectorAll<HTMLElement>('[data-part="item"]'),
];
const controlOf = (item: HTMLElement | undefined) => firstOf<HTMLElement>(item as HTMLElement, '*');
const colourOf = (element: Element) => getComputedStyle(element).color;

const bind = (canvas: HTMLElement): unknown[] => {
  const chosen: unknown[] = [];
  stopComponentScripts();
  statusItems.bindStatusBars(canvas);
  canvas.addEventListener('chooseItem', (event) =>
    chosen.push((event as CustomEvent<unknown>).detail),
  );
  return chosen;
};

export default {
  title: 'Components/Status/StatusBar',
  id: 'components-statusbar',
  component: StatusBar,
  parameters: { layout: 'fullscreen' },
};

export const Default = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    const chosen = bind(canvasElement);
    const bar = firstOf<HTMLElement>(canvasElement, 'footer');
    await expect(bar).toHaveAccessibleName('State of the app');
    await expect(bar.getBoundingClientRect().height).toBe(35);
    await expect(getComputedStyle(bar).borderBlockStartColor).toBe(tokenRgb('--ui-color-line'));
    const [text, link, button, version] = itemsOf(canvasElement).map(controlOf);
    if (!text || !link || !button || !version) throw new Error('the bar has no 4 items');
    await expect(colourOf(text)).toBe(tokenRgb('--ui-color-muted'));
    await expect(getComputedStyle(text).fontSize).toBe('13px');
    await expect(canvasElement.querySelector('[data-part="mark"]')).toBeNull();
    const end = bar.getBoundingClientRect().right - version.getBoundingClientRect().right;
    await expect(end).toBe(13);
    await userEvent.click(text);
    await expect(chosen).toEqual([]);
    await userEvent.click(button);
    await expect(chosen).toEqual([{ value: 'log' }]);
    button.blur();
    for (const control of [link, button]) {
      await userEvent.tab();
      await focusRing(control);
      await expect(getComputedStyle(control).outlineOffset).toBe('-4px');
    }
    button.blur();
  },
};

export const Fault = {
  args: fixtures.fault,
  play: async ({ canvasElement }: Play) => {
    bind(canvasElement);
    const server = controlOf(itemsOf(canvasElement)[1]);
    const mark = firstOf<HTMLElement>(server, '[data-part="mark"]');
    await expect(server).toHaveAccessibleName('Server stopped');
    await expect(colourOf(server)).toBe(tokenRgb('--ui-color-text'));
    await expect(getComputedStyle(mark).backgroundColor).toBe(tokenRgb('--ui-color-agent-error'));
    const [box, words] = [mark, firstOf(server, '[title]')].map((element) =>
      element.getBoundingClientRect(),
    );
    await expect([box?.width, box?.height]).toEqual([5, 5]);
    await expect((words?.left ?? 0) - (box?.right ?? 0)).toBe(5);
  },
};

export const Opened = {
  args: fixtures.opened,
  play: async ({ canvasElement }: Play) => {
    bind(canvasElement);
    await fillsWithInk(firstOf<HTMLElement>(canvasElement, 'button'));
  },
};

export const Working = {
  args: fixtures.working,
  play: async ({ canvasElement }: Play) => {
    bind(canvasElement);
    const region = firstOf<HTMLElement>(canvasElement, '[role="status"]');
    await expect(region.textContent?.trim()).toBe('Import started');
    await expect(region.getBoundingClientRect().width).toBeLessThanOrEqual(1);
    await expect(region.contains(itemsOf(canvasElement)[0] as HTMLElement)).toBe(false);
  },
};

export const AtWork = {
  args: fixtures.atWork,
  play: async ({ canvasElement }: Play) => {
    bind(canvasElement);
    const work = controlOf(itemsOf(canvasElement)[0]);
    const mark = firstOf<HTMLElement>(work, '[data-part="mark"]');
    await expect(colourOf(work)).toBe(tokenRgb('--ui-color-text'));
    await expect(getComputedStyle(mark).backgroundColor).toBe(tokenRgb('--ui-color-agent-working'));
    await expect(getComputedStyle(mark).animationName).toBe('none');
  },
};

export const Keys = {
  args: fixtures.keys,
  play: async ({ canvasElement }: Play) => {
    bind(canvasElement);
    const [text, link, button] = itemsOf(canvasElement).map(controlOf);
    await expect(text?.title).toBe('The last import ended at 09:40');
    await expect(link).toHaveAccessibleDescription('Open the page of the server');
    await expect(button).toHaveAccessibleName('Log');
    await expect(button).toHaveAttribute('aria-keyshortcuts', 'Control+J Meta+J');
    const sets = [...(button?.querySelectorAll<HTMLElement>('[data-part="keys"] > span') ?? [])];
    await expect(sets.filter((set) => set.checkVisibility())).toHaveLength(1);
    const sign = firstOf<HTMLElement>(button as HTMLElement, 'kbd');
    await expect(sign.closest('li')?.getBoundingClientRect().height).toBe(34);
  },
};

export const Long = {
  tags: ['visual-narrow'],
  args: fixtures.long,
  play: async ({ canvasElement }: Play) => {
    bind(canvasElement);
    await reflowsAt(canvasElement, 320);
    const items = itemsOf(canvasElement);
    await expect(items.map((item) => item.checkVisibility())).toEqual(items.map(() => true));
    for (const item of items) await expect(item.getBoundingClientRect().height).toBe(34);
    canvasElement.style.inlineSize = '144px';
    const words = firstOf<HTMLElement>(controlOf(items[6]), '[title]');
    await waitFor(() => expect(words.scrollWidth).toBeGreaterThan(words.clientWidth));
    await expect(getComputedStyle(words).textOverflow).toBe('ellipsis');
    await expect(words.title).toBe(words.textContent?.trim());
    canvasElement.style.removeProperty('inline-size');
  },
};
