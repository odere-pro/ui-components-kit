import { diffDecisions, inlineDiff } from '@odere-pro/core';
import { expect, userEvent, waitFor } from 'storybook/test';
import InlineDiff from './InlineDiff.astro';
import { firstOf, tokenRgb } from '../../test/computed.ts';

type Play = { canvasElement: HTMLElement };

const fixtures = inlineDiff.fixtures;

const action = (root: Element, name: string, hunk?: string) =>
  firstOf<HTMLButtonElement>(
    root,
    `${hunk === undefined ? '' : `[data-ui-hunk][data-id="${hunk}"] `}[data-ui-action="${name}"]`,
  );
const status = (root: Element) => firstOf<HTMLElement>(root, '[data-ui-status]');

const bound = async (root: HTMLElement) => {
  diffDecisions.bindInlineDiffs(root);
  for (const row of root.querySelectorAll<HTMLElement>('[data-ui-actions]')) {
    await expect(row.hidden).toBe(false);
  }
};

const look = async (root: HTMLElement) => {
  const hunk = getComputedStyle(firstOf(root, '[data-ui-hunk]'));
  await expect(hunk.borderTopWidth).toBe('1px');
  await expect(hunk.borderTopColor).toBe(tokenRgb('--ui-color-line'));
  await expect(hunk.borderTopLeftRadius).toBe('8px');
  await expect(Number.parseFloat(hunk.paddingLeft) + 1).toBe(13);
  await expect(hunk.backgroundColor).toBe('rgba(0, 0, 0, 0)');
  const file = getComputedStyle(firstOf(root, '.ui-inline-diff > p > code'));
  await expect(file.fontFamily).toMatch(/^"?Fragment Mono/);
  const line = getComputedStyle(firstOf(root, 'li[data-change="removed"]'));
  await expect(line.fontFamily).toMatch(/^"?Fragment Mono/);
  await expect(line.fontSize).toBe('13px');
  await expect(line.lineHeight).toBe('26px');
  await expect(line.backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
  const removed = getComputedStyle(firstOf(root, 'li[data-change="removed"] > code'));
  await expect(removed.textDecorationLine).toBe('line-through');
  await expect(removed.color).toBe(tokenRgb('--ui-color-text'));
  const seal = getComputedStyle(action(root, 'acceptAll'));
  await expect(seal.backgroundColor).toBe(tokenRgb('--ui-color-seal'));
  await expect(seal.color).toBe(tokenRgb('--ui-color-on-seal'));
  const quiet = getComputedStyle(firstOf(root, '[data-ui-action="accept"]'));
  await expect(quiet.minHeight).toBe('34px');
  await expect(getComputedStyle(firstOf(root, '[data-ui-pending]')).columnGap).toBe('8px');
  await expect(root.querySelectorAll('.ui-button[data-seal]')).toHaveLength(1);
};

export default {
  title: 'Agent parts/InlineDiff',
  component: InlineDiff,
};

export const Default = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    await bound(canvasElement);
    await look(canvasElement);
    await userEvent.tab();
    await expect(action(canvasElement, 'accept')).toHaveFocus();
    await userEvent.tab();
    await expect(action(canvasElement, 'reject')).toHaveFocus();
    await userEvent.tab();
    await expect(action(canvasElement, 'acceptAll')).toHaveFocus();
    await userEvent.tab({ shift: true });
    await userEvent.tab({ shift: true });
    await userEvent.keyboard('{Enter}');
    await expect(action(canvasElement, 'undo')).toHaveFocus();
    await waitFor(() => expect(status(canvasElement)).toHaveTextContent('Accepted'));
    await expect(firstOf(canvasElement, '[data-ui-word]')).toHaveTextContent('Accepted');
    await expect(action(canvasElement, 'acceptAll')).toBeDisabled();
    await userEvent.keyboard('{Enter}');
    await expect(action(canvasElement, 'accept')).toHaveFocus();
    await waitFor(() => expect(status(canvasElement)).toHaveTextContent('Undone'));
    await expect(action(canvasElement, 'acceptAll')).toBeEnabled();
    await expect(canvasElement.querySelector('dialog')).toBeNull();
    await userEvent.tab();
    await expect(action(canvasElement, 'reject')).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(action(canvasElement, 'undo')).toHaveFocus();
    await expect(action(canvasElement, 'undo')).toBeVisible();
    const hunk = firstOf<HTMLElement>(canvasElement, '[data-ui-hunk]');
    hunk.focus();
    await expect(getComputedStyle(hunk).outlineStyle).toBe('solid');
    await expect(getComputedStyle(hunk).outlineColor).toBe(tokenRgb('--ui-color-focus'));
    await waitFor(() => expect(status(canvasElement)).toHaveTextContent('Rejected'));
  },
};

export const Decided = {
  args: fixtures.decided,
  play: async ({ canvasElement }: Play) => {
    await bound(canvasElement);
    await expect(action(canvasElement, 'acceptAll')).toBeDisabled();
    await expect(action(canvasElement, 'undo', 'h2')).toBeVisible();
    await expect(firstOf(canvasElement, '[data-id="h2"] [data-ui-word]')).toBeVisible();
    const word = getComputedStyle(firstOf(canvasElement, '[data-ui-word]'));
    await expect(word.color).toBe(tokenRgb('--ui-color-muted'));
    await expect(word.fontSize).toBe('13px');
    await expect(action(canvasElement, 'undo', 'h1')).toHaveAccessibleDescription(
      'Accepted Added import { isOpen } from "./orders";',
    );
    await expect(action(canvasElement, 'undo', 'h2')).toHaveAccessibleDescription(
      'Rejected Removed const limit = 10;',
    );
    await userEvent.tab();
    await expect(action(canvasElement, 'undo', 'h1')).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(action(canvasElement, 'accept', 'h1')).toHaveFocus();
    await waitFor(() => expect(status(canvasElement)).toHaveTextContent('Undone'));
    await expect(action(canvasElement, 'acceptAll')).toBeEnabled();
  },
};

export const Long = {
  args: fixtures.long,
  play: async ({ canvasElement }: Play) => {
    await bound(canvasElement);
    canvasElement.style.inlineSize = '320px';
    const root = firstOf(canvasElement, '.ui-inline-diff');
    await expect(root.getBoundingClientRect().width).toBeLessThanOrEqual(320);
    await expect(root.scrollWidth).toBeLessThanOrEqual(root.clientWidth);
    for (const hunk of root.querySelectorAll('[data-ui-hunk]')) {
      await expect(hunk.scrollWidth).toBeLessThanOrEqual(hunk.clientWidth);
    }
    const line = firstOf(canvasElement, 'li[data-change="added"]');
    await expect(line.getBoundingClientRect().height).toBeGreaterThan(26);
    action(canvasElement, 'reject', 'h2').focus();
    await userEvent.keyboard('{Enter}');
    await expect(action(canvasElement, 'undo', 'h2')).toHaveFocus();
    await expect(action(canvasElement, 'undo', 'h2')).toHaveAccessibleDescription(
      /^Rejected Removed/,
    );
    await expect(action(canvasElement, 'undo', 'h2')).toBeVisible();
    await waitFor(() => expect(status(canvasElement)).toHaveTextContent('Rejected'));
    action(canvasElement, 'acceptAll').focus();
    await userEvent.keyboard(' ');
    await expect(action(canvasElement, 'undo', 'h1')).toHaveFocus();
    await waitFor(() => expect(status(canvasElement)).toHaveTextContent('All changes accepted'));
    await expect(firstOf<HTMLElement>(canvasElement, '[data-id="h2"]').dataset.decision).toBe(
      'rejected',
    );
    await expect(action(canvasElement, 'acceptAll')).toBeDisabled();
  },
};
