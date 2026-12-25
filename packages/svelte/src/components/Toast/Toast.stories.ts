import { toastMessages, toast } from '@odere-pro/ui-components-kit-core';
import { arrowUndo16 } from '@odere-pro/ui-components-kit-icons';
import { expect, userEvent, waitFor } from 'storybook/test';
import Toast from './Toast.svelte';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { mediaRuleOf } from '@odere-pro/ui-components-kit-test-kit/motion.ts';
import { settled } from '@odere-pro/ui-components-kit-test-kit/wait.ts';
import StoryIcon from '../../test/StoryIcon.svelte';
import { stopComponentScripts } from '../../test/component-scripts.ts';

type Play = { canvasElement: HTMLElement };

const { fixtures } = toast;
const rootOf = (canvas: HTMLElement) => firstOf<HTMLElement>(canvas, '.ui-toast');
const status = (canvas: HTMLElement) => firstOf<HTMLElement>(canvas, '[role="status"]');
const button = (canvas: HTMLElement, value: string) =>
  firstOf<HTMLButtonElement>(canvas, `[data-value="${value}"]`);

let stop = () => undefined as void;

const bind = (canvas: HTMLElement) => {
  stopComponentScripts();
  canvas.style.minBlockSize = '868px';
  stop = toastMessages.bindToasts(canvas);
  return rootOf(canvas);
};

const card = async (canvas: HTMLElement, message: string | undefined) => {
  const root = bind(canvas);
  await waitFor(() => expect(status(canvas).textContent).toBe(message));
  await settled(root);
  const style = getComputedStyle(root);
  await expect(style.backgroundColor).toBe(tokenRgb('--ui-color-surface'));
  await expect(style.borderTopColor).toBe(tokenRgb('--ui-color-line'));
  await expect(style.borderTopLeftRadius).toBe('13px');
  await expect(style.boxShadow).toContain('0px 8px 21px 0px');
  await expect([style.columnGap, style.rowGap]).toEqual(['13px', '13px']);
  await expect([style.paddingLeft, style.paddingRight]).toEqual(['21px', '8px']);
  const box = root.getBoundingClientRect();
  await expect([box.left, window.innerHeight - box.bottom]).toEqual([21, 21]);
  await expect(box.right).toBeLessThanOrEqual(document.documentElement.offsetWidth - 21);
  await expect(root.contains(document.activeElement)).toBe(false);
  await expect(button(canvas, 'dismiss')).toHaveAccessibleName('Close');
  return root;
};

export default {
  title: 'Compositions/Overlays/Toast',
  id: 'components-toast',
  component: Toast,
  beforeEach: () => () => stop(),
};

export const Default = {
  args: {
    ...fixtures.default,
    slots: { buttonIcon: { component: StoryIcon, props: { svg: arrowUndo16 } } },
  },
  play: async ({ canvasElement }: Play) => {
    const root = await card(canvasElement, 'Run stopped');
    await expect(getComputedStyle(firstOf(root, '[data-part="mark"]')).backgroundColor).toBe(
      tokenRgb('--ui-color-agent-done'),
    );
    await expect(button(canvasElement, 'action')).toHaveAccessibleName('Undo');
    await expect(getComputedStyle(root).animationName).toBe('ui-toast-enter');
    const still = mediaRuleOf('prefers-reduced-motion: reduce', '.ui-toast[data-open]');
    await expect(still.animationName).toBe('none');
    await expect(root.offsetHeight).toBe(52);
    const space = `${String(root.offsetHeight + 42)}px`;
    await expect(document.documentElement.style.scrollPaddingBottom).toBe(space);
  },
};

export const Empty = {
  args: fixtures.empty,
  play: async ({ canvasElement }: Play) => {
    const root = bind(canvasElement);
    canvasElement.style.minBlockSize = '';
    await expect(root.getBoundingClientRect().height).toBe(0);
    await expect(getComputedStyle(root).boxShadow).toBe('none');
    await expect(status(canvasElement)).toBeInTheDocument();
    await userEvent.tab();
    await expect(root.contains(document.activeElement)).toBe(false);
  },
};

export const MessageOnly = {
  args: fixtures.messageOnly,
  play: async ({ canvasElement }: Play) => {
    await card(canvasElement, 'Link copied');
    await expect(button(canvasElement, 'action')).not.toBeVisible();
    await expect(rootOf(canvasElement).offsetHeight).toBe(52);
  },
};

export const Long = {
  args: fixtures.long,
  tags: ['visual-narrow'],
  play: async ({ canvasElement }: Play) => {
    const root = await card(canvasElement, fixtures.long?.message ?? undefined);
    await expect(root.scrollWidth).toBe(root.clientWidth);
  },
};

export const Closes = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    const root = await card(canvasElement, 'Run stopped');
    canvasElement.style.minBlockSize = '';
    const heard: string[] = [];
    for (const type of ['action', 'dismiss'])
      root.addEventListener(type, () => heard.push(type), { once: true });
    await userEvent.click(button(canvasElement, 'dismiss'));
    await expect(root.dataset.open).toBeUndefined();
    await expect(document.documentElement.style.scrollPaddingBottom).toBe('');
    toastMessages.showToast(root, { message: 'Run stopped', actionLabel: 'Undo' });
    await userEvent.click(button(canvasElement, 'action'));
    await expect(heard).toEqual(['dismiss', 'action']);
    await expect(status(canvasElement).textContent).toBe('');
  },
};
