import { frame } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent } from 'storybook/test';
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
      firstOf<HTMLElement>(control(canvasElement, 'left-toggle'), 'button'),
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
      const button = firstOf<HTMLElement>(control(canvasElement, `${side}-toggle`), 'button');
      const place = () => {
        const [own, frameBox] = [button.getBoundingClientRect(), box.getBoundingClientRect()];
        return [own.left - frameBox.left, own.top - frameBox.top] as const;
      };
      const [x, y] = place();
      await userEvent.click(button);
      await expect(button).toHaveAttribute('aria-expanded', 'false');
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
