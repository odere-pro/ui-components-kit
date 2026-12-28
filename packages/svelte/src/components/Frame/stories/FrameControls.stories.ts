import { frame } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent } from 'storybook/test';
import Frame from '../Frame.svelte';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import {
  keepSides,
  sideWidth,
  startSideControls,
} from '@odere-pro/ui-components-kit-test-kit/side-controls.ts';
import {
  fillsQuiet,
  fillsWithInk,
  looksQuiet,
} from '@odere-pro/ui-components-kit-test-kit/toggle.ts';
import { stopComponentScripts } from '../../../test/component-scripts.ts';
import StoryList from '../../../test/StoryList.svelte';
import StoryText from '../../../test/StoryText.svelte';
import StoryNotice from './StoryNotice.svelte';

type Play = { canvasElement: HTMLElement };

const left = {
  component: StoryList,
  props: { items: ['Start', 'Guides', 'Components'] },
};
const right = {
  component: StoryList,
  props: { items: ['Overview', 'Set up', 'Use'] },
};
const main = {
  component: StoryText,
  props: {
    paragraphs: ['The first paragraph of the page.', 'The second paragraph of the page.'],
  },
};
const slots = { left, default: main, right };
const LEFT = sideWidth(0.35);
const RIGHT = sideWidth(0.1);

const parts = (root: HTMLElement) => ({
  frame: firstOf<HTMLElement>(root, '.ui-frame'),
  left: firstOf<HTMLElement>(root, 'aside[data-slot="left"]'),
  main: firstOf<HTMLElement>(root, 'main'),
});

const rightOf = (root: HTMLElement) => firstOf<HTMLElement>(root, 'aside[data-slot="right"]');

const near = async (actual: number, expected: number) =>
  expect(Math.abs(actual - expected)).toBeLessThanOrEqual(1);

const contentInside = async (side: HTMLElement, space: number) => {
  const box = side.getBoundingClientRect();
  const content = (side.firstElementChild ?? side).getBoundingClientRect();
  await near(content.left - box.left, space);
  await near(box.right - content.right, space);
};

const ring = async (element: HTMLElement) => {
  await expect(element).toHaveFocus();
  const style = getComputedStyle(element);
  await expect(style.outlineStyle).toBe('solid');
  await expect(style.outlineWidth).toBe('2px');
  await expect(style.outlineOffset).toBe('-4px');
  await expect(style.outlineColor).toBe(tokenRgb('--ui-color-focus'));
};

const control = (root: HTMLElement, name: string) =>
  firstOf<HTMLElement>(root, `.ui-frame > [data-part="${name}"]`);

const controlled = (canvas: HTMLElement, width: number) => {
  stopComponentScripts();
  canvas.style.inlineSize = `${String(width)}px`;
  return startSideControls(canvas);
};

const toggleOf = (root: HTMLElement, side: string) =>
  firstOf<HTMLElement>(control(root, `${side}-toggle`), 'button');

const widthOf = (element: HTMLElement) => element.getBoundingClientRect().width;

export default {
  title: 'Layouts/Frame/Side controls',
  id: 'layouts-frame-side-controls',
  component: Frame,
  parameters: { layout: 'fullscreen' },
};

export const SideControls = {
  beforeEach: keepSides,
  args: { ...frame.fixtures.sideControls, slots },
  play: async ({ canvasElement }: Play) => {
    const saved = controlled(canvasElement, 1440);
    const { left: start, main: content } = parts(canvasElement);
    const end = rightOf(canvasElement);
    const [handle, button] = [
      control(canvasElement, 'left-handle'),
      toggleOf(canvasElement, 'left'),
    ];
    await near(widthOf(start), LEFT);
    await near(widthOf(end), RIGHT);
    await expect(handle).toHaveAccessibleName('Site');
    await expect(button).toHaveAccessibleName('Site');
    await expect(widthOf(handle)).toBe(24);
    await near(handle.getBoundingClientRect().left, start.getBoundingClientRect().right);
    const first = firstOf<HTMLElement>(start, 'li').getBoundingClientRect();
    await expect(button.getBoundingClientRect().bottom).toBeLessThanOrEqual(first.top);

    await userEvent.tab();
    await expect(button).toHaveFocus();
    await userEvent.tab();
    await ring(start);
    await userEvent.tab();
    await ring(handle);
    await userEvent.keyboard('{End}');
    await near(widthOf(start), 377);
    await near(content.getBoundingClientRect().left, start.getBoundingClientRect().right);
    await contentInside(start, 13);
    await userEvent.keyboard('{Home}');
    await near(widthOf(start), 178);
    await userEvent.keyboard('{ArrowRight}');
    await near(widthOf(start), sideWidth(0.05));
    await expect(saved.get('odere-pro-left-width')).toBe('5');
    control(canvasElement, 'right-handle').focus();
    await userEvent.keyboard('{ArrowLeft}');
    await near(widthOf(end), sideWidth(0.15));
    await near(content.getBoundingClientRect().right, end.getBoundingClientRect().left);
  },
};

export const Collapsed = {
  beforeEach: keepSides,
  args: { ...frame.fixtures.sideControls, slots },
  play: async ({ canvasElement }: Play) => {
    controlled(canvasElement, 1440);
    const { frame: box, left: start, main: content } = parts(canvasElement);
    const end = rightOf(canvasElement);
    for (const [side, column] of [
      ['right', end],
      ['left', start],
    ] as const) {
      const button = toggleOf(canvasElement, side);
      const place = () => {
        const [own, frameBox] = [button.getBoundingClientRect(), box.getBoundingClientRect()];
        return [own.left - frameBox.left, own.top - frameBox.top] as const;
      };
      const [x, y] = place();
      await fillsWithInk(button);
      await userEvent.click(button);
      await fillsQuiet(button);
      await expect(button).toHaveFocus();
      await expect(column).not.toBeVisible();
      await expect(control(canvasElement, `${side}-handle`)).not.toBeVisible();
      await near(place()[0], x);
      await near(place()[1], y);
    }
    await near(widthOf(content), widthOf(box));
    await expect(getComputedStyle(box, '::before').display).toBe('none');
    await expect(getComputedStyle(box, '::after').display).toBe('none');
  },
};

export const EachWidth = {
  tags: ['visual-none'],
  beforeEach: keepSides,
  args: { ...frame.fixtures.sideControls, slots },
  play: async ({ canvasElement }: Play) => {
    const { left: start, main: content } = parts(canvasElement);
    const end = rightOf(canvasElement);
    for (const [width, controls] of [
      [390, []],
      [879, []],
      [880, ['left']],
      [1265, ['left']],
      [1266, ['left', 'right']],
    ] as const) {
      controlled(canvasElement, width);
      for (const side of ['left', 'right'] as const)
        for (const part of ['toggle', 'handle'])
          await expect(
            control(canvasElement, `${side}-${part}`).checkVisibility(),
            `${side} ${part}, ${String(width)} px`,
          ).toBe((controls as readonly string[]).includes(side));
      const row = firstOf<HTMLElement>(start, 'li').getBoundingClientRect();
      const top = start.getBoundingClientRect().top;
      if (width < 880) await expect(row.top - top, 'a row in the top bar').toBeLessThan(34);
      else await expect(getComputedStyle(start).paddingTop).toBe('55px');
      await expect(getComputedStyle(end).paddingTop).toBe(width < 1266 ? '34px' : '55px');
      for (const side of ['left', 'right'])
        document.documentElement.setAttribute(`data-${side}-collapsed`, '');
      await expect(start.checkVisibility(), `left, ${String(width)} px`).toBe(width < 880);
      await expect(end.checkVisibility(), `right, ${String(width)} px`).toBe(width < 1266);
      await near(widthOf(content), width);
      if (width >= 880 && width < 1266) {
        const button = control(canvasElement, 'left-toggle').getBoundingClientRect();
        const text = firstOf<HTMLElement>(end, 'li').getBoundingClientRect();
        await expect(text.left, 'the text beside the button').toBeGreaterThanOrEqual(button.right);
      }
      for (const side of ['left', 'right'])
        document.documentElement.removeAttribute(`data-${side}-collapsed`);
    }
  },
};

export const EdgePointer = {
  tags: ['visual-none'],
  beforeEach: keepSides,
  args: { ...frame.fixtures.sideControls, slots },
  play: async ({ canvasElement }: Play) => {
    controlled(canvasElement, 1440);
    const handle = control(canvasElement, 'left-handle');
    const { left: x, top } = handle.getBoundingClientRect();
    const at = (moved: number) => ({ clientX: x + 12 + moved, clientY: top + 200 });
    for (const moved of [0, 60]) {
      await userEvent.pointer([
        { keys: '[MouseLeft>]', target: handle, coords: at(0) },
        { target: handle, coords: at(moved) },
        { keys: '[/MouseLeft]', target: handle, coords: at(moved) },
      ]);
      await expect(handle).toHaveFocus();
      await expect(getComputedStyle(handle).outlineStyle, `${String(moved)} px`).toBe('none');
    }
    await userEvent.keyboard('{ArrowRight}');
    await ring(handle);
  },
};

export const SavedCollapse = {
  tags: ['visual-none'],
  beforeEach: keepSides,
  args: { ...frame.fixtures.sideControls, slots },
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '1440px';
    const buttons = ['left', 'right'].map((side) => toggleOf(canvasElement, side));
    for (const button of buttons) await fillsWithInk(button);
    stopComponentScripts();
    for (const side of ['left', 'right'])
      document.documentElement.setAttribute(`data-${side}-collapsed`, '');
    const looks = buttons.map((button) => [button.ariaExpanded, looksQuiet(button)]);
    await expect(looks).toEqual([
      ['true', true],
      ['true', true],
    ]);
  },
};

export const StickyBar = {
  beforeEach: keepSides,
  args: {
    ...frame.fixtures.sideControls,
    slots: { left, default: { component: StoryNotice, props: { rows: 60 } }, right },
  },
  play: async ({ canvasElement }: Play) => {
    controlled(canvasElement, 1440);
    const button = toggleOf(canvasElement, 'left');
    await userEvent.click(button);
    const text = firstOf<HTMLElement>(canvasElement, '[data-story-notice] > span');
    try {
      for (const top of [300, 0]) {
        window.scrollTo({ top, behavior: 'instant' });
        const own = button.getBoundingClientRect();
        const [x, y] = [own.left + own.width / 2, own.top + own.height / 2];
        const topmost = document.elementFromPoint(x, y);
        await expect(button.contains(topmost), `after a scroll of ${String(top)}`).toBe(true);
        await expect(text.getBoundingClientRect().left).toBeGreaterThanOrEqual(own.right);
      }
    } finally {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  },
};
