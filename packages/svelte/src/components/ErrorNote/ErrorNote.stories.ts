import { errorNote, errorRetry } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent } from 'storybook/test';
import { contrastOn, colourOf, printOn } from '@odere-pro/ui-components-kit-test-kit/colour.ts';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { gapBetween, reflowsAt } from '@odere-pro/ui-components-kit-test-kit/layout.ts';
import ErrorNote from './ErrorNote.svelte';

type Play = { canvasElement: HTMLElement };

const fixtures = errorNote.fixtures;
const box = (root: HTMLElement) => firstOf<HTMLElement>(root, '.ui-error-note');
const part = (root: HTMLElement, name: string) =>
  firstOf<HTMLElement>(root, `.ui-error-note [data-part="${name}"]`);
const retry = (root: HTMLElement) => firstOf<HTMLButtonElement>(root, '[data-value="retry"]');
const rect = (element: Element) => element.getBoundingClientRect();

const look = async (root: HTMLElement) => {
  errorRetry.bindErrorNotes(root);
  const style = getComputedStyle(box(root));
  await expect(style.backgroundColor).toBe('rgba(0, 0, 0, 0)');
  for (const side of [style.borderTopWidth, style.borderBottomWidth])
    await expect(side).toBe('1px');
  await expect(style.borderLeftWidth).toBe('0px');
  await expect(style.borderTopColor).toBe(tokenRgb('--ui-color-line'));
  await expect(style.paddingTop).toBe('13px');
  const icon = firstOf<SVGElement>(part(root, 'icon'), 'svg');
  const error = getComputedStyle(icon).color;
  await expect(error).toBe(tokenRgb('--ui-color-agent-error'));
  await expect(contrastOn(error, colourOf(root, '--ui-color-page'))).toBeGreaterThanOrEqual(3);
  await expect(rect(icon).width).toBe(20);
  await expect(rect(icon).top - rect(part(root, 'message')).top).toBe(3);
  await expect(rect(part(root, 'message')).left - rect(icon).right).toBe(13);
  await expect(getComputedStyle(part(root, 'word')).fontWeight).toBe('500');
  await expect(getComputedStyle(part(root, 'message')).color).toBe(tokenRgb('--ui-color-text'));
};

const under = async (root: HTMLElement) => {
  await expect(rect(retry(root)).left).toBe(rect(part(root, 'message')).left);
  await expect(gapBetween(part(root, 'detail'), retry(root))).toBe(13);
  await expect(part(root, 'detail')).toBeVisible();
  await expect(rect(part(root, 'message')).right).toBe(rect(box(root)).right);
};

export default {
  title: 'Compositions/Feedback/ErrorNote',
  id: 'components-errornote',
  component: ErrorNote,
};

export const Default = {
  args: fixtures.default,
  play: async ({ canvasElement: root }: Play) => {
    root.style.inlineSize = '768px';
    await look(root);
    await expect(part(root, 'message')).toHaveTextContent(/^Error\. The run stopped/);
    await expect(getComputedStyle(part(root, 'detail')).color).toBe(tokenRgb('--ui-color-muted'));
    await expect(gapBetween(part(root, 'message'), part(root, 'detail'))).toBe(3);
    await expect(rect(retry(root)).right).toBe(rect(box(root)).right);
    await expect(rect(retry(root)).top).toBe(rect(part(root, 'message')).top);
    await expect(rect(box(root)).height).toBe(1 + 13 + 26 + 3 + 21 + 13 + 1);
    await expect(retry(root)).toHaveAccessibleDescription(/^Error\. The run stopped/);
    let count = 0;
    root.addEventListener('retry', () => (count += 1));
    (document.activeElement as HTMLElement | null)?.blur();
    await userEvent.tab();
    await expect(retry(root)).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard(' ');
    await expect(count).toBe(2);
    retry(root).blur();
  },
};

export const MessageOnly = {
  args: fixtures.messageOnly,
  play: async ({ canvasElement: root }: Play) => {
    root.style.inlineSize = '768px';
    await look(root);
    await expect(rect(box(root)).height).toBe(1 + 13 + 26 + 13 + 1);
    await expect(rect(part(root, 'message')).right).toBe(rect(box(root)).right);
  },
};

export const Long = {
  args: fixtures.long,
  play: async ({ canvasElement: root }: Play) => {
    await reflowsAt(root, 320);
    await look(root);
    await under(root);
  },
};

export const Mobile = {
  args: fixtures.long,
  play: async ({ canvasElement: root }: Play) => {
    root.style.inlineSize = '348px';
    await look(root);
    await under(root);
  },
};

export const LongButton = {
  args: {
    ...fixtures.long,
    buttonLabel: 'Accept the 14 new files of the weekly report and start again from step 3',
  },
  play: async ({ canvasElement: root }: Play) => {
    root.style.inlineSize = '440px';
    await look(root);
    const width = rect(box(root)).width;
    await expect(rect(retry(root)).width).toBeLessThanOrEqual(width / 2);
    await expect(rect(part(root, 'message')).width).toBeGreaterThan(width / 3);
    await expect(rect(retry(root)).left - rect(part(root, 'message')).right).toBeCloseTo(13, 0);
    await expect(root.scrollWidth).toBeLessThanOrEqual(root.clientWidth);
  },
};

export const Print = {
  args: fixtures.default,
  play: async ({ canvasElement: root }: Play) => {
    errorRetry.bindErrorNotes(root);
    printOn(root);
    await expect(retry(root)).not.toBeVisible();
    await expect(part(root, 'message')).toBeVisible();
    await expect(getComputedStyle(box(root)).borderTopColor).toBe('rgb(13, 13, 13)');
  },
};
