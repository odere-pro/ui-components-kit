import { diffDecisions, inlineDiff } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent } from 'storybook/test';
import InlineDiff from './InlineDiff.svelte';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { nextFrame } from '@odere-pro/ui-components-kit-test-kit/wait.ts';
import { swatchesStayWithTheirValue, swatchFills, swatchLook } from '../../test/swatches.ts';

type Play = { canvasElement: HTMLElement };

const fixtures = inlineDiff.fixtures;

const action = (root: Element, name: string, hunk?: string) =>
  firstOf<HTMLButtonElement>(
    root,
    `${hunk === undefined ? '' : `[data-ui-hunk][data-id="${hunk}"] `}[data-value="${name}"]`,
  );
const count = (root: Element) => firstOf<HTMLElement>(root, '[data-ui-count]');
const status = (root: Element) => firstOf<HTMLElement>(root, '[data-ui-status]');

const says = async (root: Element, text: string) => {
  await nextFrame();
  await expect(status(root)).toHaveTextContent(text);
};

const bound = async (root: HTMLElement) => {
  diffDecisions.bindInlineDiffs(root);
  for (const row of root.querySelectorAll<HTMLElement>('[data-ui-actions]')) {
    await expect(row.hidden).toBe(false);
  }
};

const sideBySide = async (root: HTMLElement) => {
  const accept = action(root, 'accept').getBoundingClientRect();
  const lines = firstOf(root, '[data-ui-hunk] > ol').getBoundingClientRect();
  const file = firstOf(root, '[data-ui-hunk] > div > p').getBoundingClientRect();
  const reject = action(root, 'reject').getBoundingClientRect();
  await expect(lines.top - accept.bottom).toBe(8);
  await expect(file.top).toBeGreaterThan(accept.top);
  await expect(file.bottom).toBeLessThan(accept.bottom);
  await expect(file.left).toBe(lines.left);
  await expect(reject.right).toBeCloseTo(lines.right, 1);
  await expect(reject.left - accept.right).toBeCloseTo(5, 1);
  const foot = firstOf(root, '[data-ui-foot]');
  await expect(getComputedStyle(foot).borderTopWidth).toBe('1px');
  await expect(foot.getBoundingClientRect().top - lines.bottom).toBe(8);
  const count = firstOf(root, '[data-ui-count]').getBoundingClientRect();
  await expect(count.left).toBe(lines.left);
  await expect(action(root, 'acceptAll').getBoundingClientRect().right).toBeCloseTo(lines.right, 1);
};

const look = async (root: HTMLElement) => {
  const box = getComputedStyle(firstOf(root, '[data-ui-hunk] > ol'));
  await expect(box.borderTopWidth).toBe('1px');
  await expect(box.borderTopColor).toBe(tokenRgb('--ui-color-line'));
  await expect(box.borderTopLeftRadius).toBe('8px');
  await expect(box.backgroundColor).toBe(tokenRgb('--ui-color-side'));
  const file = getComputedStyle(firstOf(root, '[data-ui-hunk] > div > p > code'));
  await expect(file.color).toBe(tokenRgb('--ui-color-muted'));
  await expect(file.fontFamily).toMatch(/^"?Fragment Mono/);
  const line = getComputedStyle(firstOf(root, 'li[data-change="removed"]'));
  await expect(line.fontFamily).toMatch(/^"?Fragment Mono/);
  await expect(line.fontSize).toBe('13px');
  await expect(line.lineHeight).toBe('26px');
  await expect(Number.parseFloat(line.paddingLeft) + 1).toBe(13);
  await expect(line.backgroundColor).toBe(tokenRgb('--ui-color-agent-error-wash'));
  await expect(line.textDecorationLine).toBe('none');
  const code = getComputedStyle(firstOf(root, 'li[data-change="removed"] > code'));
  await expect(code.textDecorationLine).toBe('line-through');
  await expect(line.color).toBe(tokenRgb('--ui-color-text'));
  const added = getComputedStyle(firstOf(root, 'li[data-change="added"]'));
  await expect(added.backgroundColor).toBe(tokenRgb('--ui-color-agent-done-wash'));
  await expect(added.color).toBe(tokenRgb('--ui-color-text'));
  const seal = getComputedStyle(action(root, 'acceptAll'));
  await expect(seal.backgroundColor).toBe(tokenRgb('--ui-color-seal'));
  await expect(seal.color).toBe(tokenRgb('--ui-color-on-seal'));
  const quiet = getComputedStyle(firstOf(root, '[data-value="accept"]'));
  await expect(quiet.minHeight).toBe('34px');
  await expect(getComputedStyle(firstOf(root, '[data-ui-pending]')).columnGap).toBe('5px');
  await expect(root.querySelectorAll('.ui-button[data-seal]')).toHaveLength(1);
  for (const name of ['accept', 'reject', 'acceptAll']) {
    const icon = firstOf(action(root, name), 'svg').getBoundingClientRect();
    await expect([icon.width, icon.height]).toEqual([16, 16]);
  }
  await sideBySide(root);
};

export default {
  title: 'Compositions/Agent/InlineDiff',
  id: 'agent-parts-inlinediff',
  component: InlineDiff,
};

const firstState = async (root: HTMLElement) => {
  await expect(root.querySelector('[data-decision]')).toBeNull();
  await expect(action(root, 'accept')).toBeVisible();
  await expect(action(root, 'reject')).toBeVisible();
  await expect(action(root, 'undo')).not.toBeVisible();
  await expect(action(root, 'acceptAll')).toBeEnabled();
  await expect(status(root)).toBeEmptyDOMElement();
};

const acceptPart = async (root: HTMLElement) => {
  await userEvent.tab();
  await expect(action(root, 'accept')).toHaveFocus();
  await userEvent.tab();
  await expect(action(root, 'reject')).toHaveFocus();
  await userEvent.tab();
  await expect(action(root, 'acceptAll')).toHaveFocus();
  await userEvent.tab({ shift: true });
  await userEvent.tab({ shift: true });
  await userEvent.keyboard('{Enter}');
  await expect(action(root, 'undo')).toHaveFocus();
  await says(root, 'Accepted. 1 of 1 parts reviewed');
  await expect(count(root)).toHaveTextContent('1 of 1 parts reviewed');
  await expect(firstOf(root, '[data-ui-word]')).toHaveTextContent('Accepted');
  await expect(action(root, 'acceptAll')).toBeDisabled();
};

const undoPart = async (root: HTMLElement) => {
  await userEvent.keyboard('{Enter}');
  await expect(action(root, 'accept')).toHaveFocus();
  await says(root, 'Undone');
  await expect(action(root, 'acceptAll')).toBeEnabled();
  await expect(root.querySelector('dialog')).toBeNull();
};

const rejectPart = async (root: HTMLElement) => {
  await userEvent.tab();
  await expect(action(root, 'reject')).toHaveFocus();
  await userEvent.keyboard('{Enter}');
  await expect(action(root, 'undo')).toHaveFocus();
  await expect(action(root, 'undo')).toBeVisible();
  await says(root, 'Rejected');
};

const steps =
  (...parts: ((root: HTMLElement) => Promise<void>)[]) =>
  async ({ canvasElement }: Play) => {
    for (const part of [bound, ...parts]) await part(canvasElement);
  };

const narrow = async (root: HTMLElement) => {
  root.style.inlineSize = '320px';
};

export const Default = {
  args: fixtures.default,
  play: steps(look, firstState),
};

export const AcceptPart = {
  args: fixtures.default,
  play: steps(acceptPart),
};

export const UndoPart = {
  args: fixtures.default,
  play: steps(acceptPart, undoPart),
};

export const RejectPart = {
  args: fixtures.default,
  play: steps(acceptPart, undoPart, rejectPart),
};

export const PartWithFocus = {
  args: fixtures.default,
  play: steps(acceptPart, undoPart, rejectPart, async (root) => {
    const hunk = firstOf<HTMLElement>(root, '[data-ui-hunk]');
    hunk.focus();
    await expect(getComputedStyle(hunk).outlineStyle).toBe('solid');
    await expect(getComputedStyle(hunk).outlineColor).toBe(tokenRgb('--ui-color-focus'));
    await says(root, 'Rejected');
  }),
};

export const Decided = {
  args: fixtures.decided,
  play: steps(async (root) => {
    await expect(action(root, 'acceptAll')).toBeDisabled();
    await expect(action(root, 'undo', 'h2')).toBeVisible();
    await expect(firstOf(root, '[data-id="h2"] [data-ui-word]')).toBeVisible();
    const word = getComputedStyle(firstOf(root, '[data-ui-word]'));
    await expect(word.color).toBe(tokenRgb('--ui-color-muted'));
    await expect(word.fontSize).toBe('13px');
    await expect(action(root, 'undo', 'h1')).toHaveAccessibleDescription(
      'Accepted Added import { isOpen } from "./orders";',
    );
    await expect(action(root, 'undo', 'h2')).toHaveAccessibleDescription(
      'Rejected Removed const limit = 10;',
    );
  }),
};

export const UndoDecided = {
  args: fixtures.decided,
  play: steps(async (root) => {
    await expect(action(root, 'acceptAll')).toBeDisabled();
    await userEvent.tab();
    await expect(action(root, 'undo', 'h1')).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(action(root, 'accept', 'h1')).toHaveFocus();
    await says(root, 'Undone');
    await expect(action(root, 'acceptAll')).toBeEnabled();
  }),
};

export const ReviewedBefore = {
  args: fixtures.reviewedBefore,
  play: async ({ canvasElement }: Play) => {
    await bound(canvasElement);
    await expect(count(canvasElement)).toHaveTextContent('2 of 3 parts reviewed');
    const same = getComputedStyle(firstOf(canvasElement, 'li[data-change="same"]'));
    await expect(same.color).toBe(tokenRgb('--ui-color-muted'));
    await expect(same.backgroundColor).toBe('rgba(0, 0, 0, 0)');
    const texts = [...canvasElement.querySelectorAll('li > code')].map(
      (code) => code.getBoundingClientRect().left,
    );
    await expect(new Set(texts).size).toBe(1);
    canvasElement.dataset.mode = 'print';
    await expect(count(canvasElement)).toBeVisible();
    await expect(firstOf(canvasElement, '[data-ui-hunk] > div > p')).toBeVisible();
    await expect(action(canvasElement, 'acceptAll')).not.toBeVisible();
    delete canvasElement.dataset.mode;
  },
};

export const Long = {
  args: fixtures.long,
  play: steps(narrow, async (canvas) => {
    const root = firstOf(canvas, '.ui-inline-diff');
    await expect(root.getBoundingClientRect().width).toBeLessThanOrEqual(320);
    await expect(root.scrollWidth).toBeLessThanOrEqual(root.clientWidth);
    for (const hunk of root.querySelectorAll('[data-ui-hunk]')) {
      await expect(hunk.scrollWidth).toBeLessThanOrEqual(hunk.clientWidth);
    }
    const line = firstOf(canvas, 'li[data-change="added"]');
    await expect(line.getBoundingClientRect().height).toBeGreaterThan(26);
    canvas.dataset.mode = 'print';
    await expect(firstOf(canvas, '[data-id="h1"] > div')).toBeVisible();
    await expect(firstOf(canvas, '[data-id="h2"] > div').getBoundingClientRect().height).toBe(0);
    delete canvas.dataset.mode;
  }),
};

export const AcceptAll = {
  args: fixtures.long,
  play: steps(narrow, async (root) => {
    action(root, 'reject', 'h2').focus();
    await userEvent.keyboard('{Enter}');
    await expect(action(root, 'undo', 'h2')).toHaveFocus();
    await expect(action(root, 'undo', 'h2')).toHaveAccessibleDescription(/^Rejected Removed/);
    await expect(action(root, 'undo', 'h2')).toBeVisible();
    await says(root, 'Rejected');
    action(root, 'acceptAll').focus();
    await userEvent.keyboard(' ');
    await expect(action(root, 'undo', 'h1')).toHaveFocus();
    await says(root, 'All changes accepted');
    await expect(firstOf<HTMLElement>(root, '[data-id="h2"]').dataset.decision).toBe('rejected');
    await expect(action(root, 'acceptAll')).toBeDisabled();
  }),
};

export const Colours = {
  args: fixtures.colours,
  play: async ({ canvasElement }: Play) => {
    await bound(canvasElement);
    await expect(swatchFills(canvasElement)).toEqual([
      '#f5f4f0',
      '#c23b22',
      '#bd4d00',
      'rgb(13 13 13 / 0.07)',
      'rgb(13 13 13 / 0.11)',
      '#ffffff',
    ]);
    await expect(canvasElement.querySelectorAll('[data-ui-swatch] > path')).toHaveLength(2);
    await swatchLook(
      canvasElement,
      (fixtures.colours?.hunks ?? []).flatMap(({ lines }) => lines.map(({ text }) => text)),
    );
    await swatchesStayWithTheirValue(canvasElement);
  },
};
