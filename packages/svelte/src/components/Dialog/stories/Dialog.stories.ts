import { dialogOpening, dialog } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent } from 'storybook/test';
import Dialog from '../Dialog.svelte';
import { firstOf, tokenOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { showsRing } from '@odere-pro/ui-components-kit-test-kit/focus-ring.ts';
import { mediaRuleOf } from '@odere-pro/ui-components-kit-test-kit/motion.ts';
import { settled } from '@odere-pro/ui-components-kit-test-kit/wait.ts';
import { stopComponentScripts } from '../../../test/component-scripts.ts';

type Play = { canvasElement: HTMLElement };

const { fixtures } = dialog;
const rootOf = (canvas: HTMLElement) => firstOf<HTMLDialogElement>(canvas, 'dialog');
const part = (canvas: HTMLElement, name: string) =>
  firstOf<HTMLElement>(canvas, `dialog > [data-part="${name}"]`);
const button = (canvas: HTMLElement, value: string) =>
  firstOf<HTMLButtonElement>(canvas, `dialog [data-value="${value}"]`);
const px = (value: string) => Number.parseFloat(value);

const painted = (canvas: HTMLElement, token: string) => {
  const probe = document.createElement('div');
  probe.style.backgroundColor = `var(${token})`;
  canvas.append(probe);
  const colour = getComputedStyle(probe).backgroundColor;
  probe.remove();
  return colour;
};

const viewOf = (canvas: HTMLElement) => {
  const probe = document.createElement('div');
  probe.style.cssText = 'position: fixed; inset: 0';
  canvas.append(probe);
  const view = probe.getBoundingClientRect();
  probe.remove();
  return view;
};

const opened = async (canvas: HTMLElement) => {
  stopComponentScripts();
  canvas.style.minBlockSize = '868px';
  dialogOpening.bindDialogs(canvas);
  const root = rootOf(canvas);
  dialogOpening.openDialog(root);
  await expect(root.matches(':modal')).toBe(true);
  await settled(root);
  return root;
};

const card = async (canvas: HTMLElement) => {
  const root = await opened(canvas);
  const style = getComputedStyle(root);
  await expect(style.backgroundColor).toBe(tokenRgb('--ui-color-surface'));
  await expect(px(style.paddingLeft) + px(style.borderLeftWidth)).toBe(34);
  await expect(style.borderTopLeftRadius).toBe('21px');
  await expect(style.boxShadow).toContain('0px 13px 34px 0px');
  await expect(getComputedStyle(root, '::backdrop').backgroundColor).toBe(
    painted(canvas, '--ui-color-scrim'),
  );
  const box = root.getBoundingClientRect();
  const view = viewOf(canvas);
  await expect(Math.abs(box.left - view.left - (view.right - box.right))).toBeLessThan(1);
  await expect(box.left).toBeGreaterThanOrEqual(21);
  await expect(box.top).toBeGreaterThanOrEqual(21);
  const [title, text] = [part(canvas, 'title'), part(canvas, 'text')];
  await expect(getComputedStyle(title).fontSize).toBe(tokenOf('--ui-type-h3-size'));
  await expect(text.getBoundingClientRect().top - title.getBoundingClientRect().bottom).toBe(13);
  const actions = part(canvas, 'actions').getBoundingClientRect();
  await expect(actions.top - text.getBoundingClientRect().bottom).toBe(21);
  await expect(root).toHaveAccessibleName(title.textContent ?? '');
  await expect(root).toHaveAccessibleDescription(text.textContent ?? '');
  return root;
};

export default {
  title: 'Compositions/Overlays/Dialog (modal)',
  id: 'components-dialog',
  component: Dialog,
};

export const Default = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    const root = await card(canvasElement);
    await expect(button(canvasElement, 'confirm')).toHaveFocus();
    const [cancel, main] = ['dismiss', 'confirm'].map((value) =>
      button(canvasElement, value).getBoundingClientRect(),
    );
    await expect((main?.left ?? 0) - (cancel?.right ?? 0)).toBe(8);
    await expect(main?.right).toBe(part(canvasElement, 'actions').getBoundingClientRect().right);
    await expect(getComputedStyle(document.documentElement).overflow).toBe('hidden');
    await expect(getComputedStyle(root).animationName).toBe('ui-dialog-enter');
    const still = mediaRuleOf('prefers-reduced-motion: reduce', '.ui-dialog:modal');
    await expect(still.animationName).toBe('none');
  },
};

export const Destructive = {
  args: fixtures.destructive,
  play: async ({ canvasElement }: Play) => {
    await card(canvasElement);
    await expect(button(canvasElement, 'dismiss')).toHaveFocus();
    const main = button(canvasElement, 'confirm');
    await expect(getComputedStyle(main).backgroundColor).toBe(tokenRgb('--ui-color-seal'));
  },
};

export const Long = {
  args: fixtures.long,
  tags: ['visual-narrow'],
  play: async ({ canvasElement }: Play) => {
    const root = await card(canvasElement);
    await expect(root.scrollWidth).toBe(root.clientWidth);
    for (const value of ['dismiss', 'confirm'])
      await expect(button(canvasElement, value).getBoundingClientRect().right).toBeLessThanOrEqual(
        root.getBoundingClientRect().right,
      );
  },
};

const closeOnly = async (canvas: HTMLElement) => {
  const root = await opened(canvas);
  const close = button(canvas, 'dismiss');
  await expect(close).toHaveFocus();
  await expect(close).toHaveAccessibleName('Close');
  await expect(root.querySelector('[data-part="actions"]')).toBeNull();
  const [box, place] = [root.getBoundingClientRect(), close.getBoundingClientRect()];
  await expect([box.right - place.right, place.top - box.top]).toEqual([34, 34]);
  await expect([place.width, place.height]).toEqual([34, 34]);
  await expect(place.left).toBeGreaterThanOrEqual(
    part(canvas, 'title').getBoundingClientRect().left,
  );
  return root;
};

export const CloseLabel = {
  args: fixtures.closeLabel,
  play: async ({ canvasElement }: Play) => {
    await closeOnly(canvasElement);
    const close = button(canvasElement, 'dismiss');
    await showsRing(close);
    close.focus();
  },
};

export const Wide = {
  args: fixtures.wide,
  tags: ['visual-narrow'],
  play: async ({ canvasElement }: Play) => {
    const root = await closeOnly(canvasElement);
    const view = viewOf(canvasElement).width;
    const columns = ((view - 110 - 252) / 13) * 8 + 147;
    const width = view < 880 ? view - 42 : Math.max(672, columns);
    await expect(Math.abs(root.getBoundingClientRect().width - width)).toBeLessThan(1);
  },
};

export const Open = {
  args: fixtures.open,
  play: async ({ canvasElement }: Play) => {
    await card(canvasElement);
    await expect(button(canvasElement, 'confirm')).toHaveFocus();
  },
};

export const Closes = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    const root = await opened(canvasElement);
    const heard: string[] = [];
    for (const type of ['confirm', 'dismiss'])
      root.addEventListener(type, () => heard.push(type), { once: true });
    await userEvent.click(button(canvasElement, 'dismiss'));
    await expect(root.open).toBe(false);
    dialogOpening.openDialog(root);
    await userEvent.click(button(canvasElement, 'confirm'));
    await expect(heard).toEqual(['dismiss', 'confirm']);
    await expect(root).not.toBeVisible();
    canvasElement.style.minBlockSize = '';
  },
};
