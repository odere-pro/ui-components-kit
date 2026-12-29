import { appNav, frame } from '@odere-pro/ui-components-kit-core';
import { expect, waitFor } from 'storybook/test';
import Frame from '../Frame.svelte';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import {
  keepSides,
  sideWidth,
  startSideControls,
} from '@odere-pro/ui-components-kit-test-kit/side-controls.ts';
import { stopComponentScripts } from '../../../test/component-scripts.ts';
import StoryList from '../../../test/StoryList.svelte';
import StoryText from '../../../test/StoryText.svelte';
import AppNav from '../../AppNav/AppNav.svelte';

type Play = { canvasElement: HTMLElement };

const { fixtures } = frame;
const top = { component: AppNav, props: appNav.fixtures.default };
const left = { component: StoryList, props: { items: ['Start', 'Guides', 'Components'] } };
const right = { component: StoryList, props: { items: ['Overview', 'Set up', 'Use'] } };
const main = (count: number) => ({
  component: StoryText,
  props: {
    paragraphs: Array.from({ length: count }, (_, index) => `Paragraph ${String(index + 1)}`),
  },
});
const slots = { top, left, default: main(3), right };

const boxOf = (root: HTMLElement, selector: string) =>
  firstOf<HTMLElement>(root, selector).getBoundingClientRect();
const TOP = '[data-slot="top"]';
const LEFT = 'aside[data-slot="left"]';
const RIGHT = 'aside[data-slot="right"]';

const near = async (actual: number, expected: number, what: string) =>
  expect(Math.abs(actual - expected), what).toBeLessThanOrEqual(1);

const bar = async (canvas: HTMLElement, width: number) => {
  canvas.style.inlineSize = `${String(width)}px`;
  const [frameBox, box] = [boxOf(canvas, '.ui-frame'), boxOf(canvas, TOP)];
  await near(box.top, frameBox.top, 'top of the bar');
  await near(box.width, width, 'width of the bar');
  await expect(box.height).toBe(55);
  if (width >= 880)
    await expect(getComputedStyle(firstOf(canvas, TOP)).backgroundColor).toBe(
      tokenRgb('--ui-color-side'),
    );
  return box;
};

export default {
  title: 'Layouts/Frame/Top bar',
  id: 'layouts-frame-top-bar',
  component: Frame,
  parameters: { layout: 'fullscreen' },
};

export const Top = {
  args: { ...fixtures.default, slots },
  play: async ({ canvasElement }: Play) => {
    const box = await bar(canvasElement, 1440);
    const [start, content, end] = [LEFT, 'main', RIGHT].map((name) => boxOf(canvasElement, name));
    if (!start || !content || !end) throw new Error('no columns in the story');
    for (const column of [start, content, end]) await near(column.top, box.bottom, 'top');
    await near(start.width, sideWidth(0.5), 'width of the left slot');
    await near(content.left, start.right, 'start of the main slot');
    await near(end.left, content.right, 'start of the right slot');
  },
};

export const TopOnly = {
  args: { ...fixtures.leftOnly, slots: { top, default: main(3) } },
  play: async ({ canvasElement }: Play) => {
    const box = await bar(canvasElement, 1440);
    await expect(canvasElement.querySelector('aside')).toBeNull();
    await near(boxOf(canvasElement, 'main').left, box.left, 'start of the main slot');
    await near(boxOf(canvasElement, 'main').width, 1440, 'width of the main slot');
    await expect(getComputedStyle(firstOf(canvasElement, '.ui-frame'), '::before').display).toBe(
      'none',
    );
  },
};

export const TopControls = {
  beforeEach: keepSides,
  args: { ...fixtures.sideControls, slots },
  play: async ({ canvasElement }: Play) => {
    stopComponentScripts();
    canvasElement.style.inlineSize = '1440px';
    startSideControls(canvasElement);
    const box = await bar(canvasElement, 1440);
    for (const side of ['left', 'right']) {
      const toggle = boxOf(canvasElement, `[data-part="${side}-toggle"]`);
      const handle = boxOf(canvasElement, `[data-part="${side}-handle"]`);
      await near(toggle.top - box.bottom, 8, `space above the ${side} toggle`);
      await near(handle.top, box.bottom, `top of the ${side} edge`);
    }
  },
};

export const TopNarrow = {
  args: { ...fixtures.default, slots },
  play: async ({ canvasElement }: Play) => {
    const box = await bar(canvasElement, 390);
    const [start, content, end] = [LEFT, 'main', RIGHT].map((name) => boxOf(canvasElement, name));
    if (!start || !content || !end) throw new Error('no slots in the story');
    await near(start.top, box.bottom, 'top of the left slot');
    await expect(start.height).toBe(55);
    await near(content.top, start.bottom, 'top of the main slot');
    await near(end.top, content.bottom, 'top of the right slot');
  },
};

export const TopStays = {
  tags: ['visual-none'],
  args: { ...fixtures.skipLink, slots: { top, left, default: main(60), right } },
  play: async ({ canvasElement }: Play) => {
    for (const width of [1440, 1000, 390]) {
      const { height } = await bar(canvasElement, width);
      const last = firstOf<HTMLElement>(canvasElement, 'main p:nth-of-type(40)');
      last.scrollIntoView({ block: 'start', behavior: 'instant' });
      const at = `${String(width)} px`;
      await waitFor(() => expect(boxOf(canvasElement, TOP).top, at).toBeCloseTo(0, 0));
      await expect(last.getBoundingClientRect().top, at).toBeGreaterThanOrEqual(height - 1);
      if (width >= 880) await near(boxOf(canvasElement, LEFT).top, height, `left slot, ${at}`);
      if (width >= 1266) await near(boxOf(canvasElement, RIGHT).top, height, `right slot, ${at}`);
      firstOf(canvasElement, '.ui-frame').scrollIntoView({ block: 'start', behavior: 'instant' });
    }
  },
};
