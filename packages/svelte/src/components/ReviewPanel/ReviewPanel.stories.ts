import {
  diffDecisions,
  inlineDiff,
  reviewFlow,
  reviewPanel,
} from '@odere-pro/ui-components-kit-core';
import { expect, userEvent } from 'storybook/test';
import InlineDiff from '../InlineDiff/InlineDiff.svelte';
import ReviewPanel from './ReviewPanel.svelte';
import {
  channelsOf,
  contrastOf,
  firstOf,
  tokenRgb,
} from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { nextFrame } from '@odere-pro/ui-components-kit-test-kit/wait.ts';

type Play = { canvasElement: HTMLElement };

const fixtures = reviewPanel.fixtures;
const changes = { changes: { component: InlineDiff, props: inlineDiff.fixtures.default } };

const fileButton = (root: Element, file: string) =>
  firstOf<HTMLButtonElement>(root, `ul > li > button[data-value="${file}"]`);
const commit = (root: Element) => firstOf<HTMLButtonElement>(root, '[data-value="commit"]');

const bound = async (root: HTMLElement) => {
  reviewFlow.bindReviewPanels(root);
  diffDecisions.bindInlineDiffs(root);
  await expect(firstOf<HTMLElement>(root, 'ul > li > button[data-value]').hidden).toBe(false);
  await expect(firstOf<HTMLElement>(root, '[data-ui-file-text]')).not.toBeVisible();
};

const look = async (root: HTMLElement) => {
  const panel = getComputedStyle(firstOf(root, '.ui-review-panel'));
  await expect(panel.backgroundColor).toBe(tokenRgb('--ui-color-surface'));
  await expect(panel.paddingLeft).toBe('21px');
  await expect(panel.borderTopLeftRadius).toBe('13px');
  await expect(panel.borderTopWidth).toBe('0px');
  await expect(panel.rowGap).toBe('13px');
  const heading = getComputedStyle(firstOf(root, 'h3'));
  await expect(heading.fontSize).toBe('16px');
  await expect(heading.fontWeight).toBe('500');
  await expect(heading.marginTop).toBe('0px');
  const name = getComputedStyle(firstOf(root, 'ul > li > button[data-value] > code'));
  await expect(name.fontFamily).toMatch(/^"?Fragment Mono/);
  await expect(name.fontSize).toBe('13px');
  const current = getComputedStyle(fileButton(root, 'src/report.ts'));
  await expect(current.backgroundColor).toBe(tokenRgb('--ui-color-text'));
  await expect(current.color).toBe(tokenRgb('--ui-color-page'));
  const other = getComputedStyle(fileButton(root, 'src/report.test.ts'));
  const quiet = getComputedStyle(commit(root));
  await expect(quiet.backgroundColor).toMatch(/^rgba\(.*, 0\.07\)$/);
  await expect(other.backgroundColor).toBe(quiet.backgroundColor);
  const surface = channelsOf(tokenRgb('--ui-color-surface'));
  const alpha = Number(/, ([\d.]+)\)$/.exec(other.backgroundColor)?.[1] ?? '1');
  const quietFill = channelsOf(other.backgroundColor).map(
    (value, i) => value * alpha + (surface[i] ?? 0) * (1 - alpha),
  );
  const ink = channelsOf(current.backgroundColor);
  await expect(contrastOf(ink, quietFill)).toBeGreaterThanOrEqual(3);
  await expect(contrastOf(ink, surface)).toBeGreaterThanOrEqual(3);
  await expect(other.minHeight).toBe('34px');
  await expect(quiet.color).toBe(tokenRgb('--ui-color-text'));
  await expect(root.querySelectorAll('.ui-button[data-seal]')).toHaveLength(1);
};

export default {
  title: 'Compositions/Agent/ReviewPanel',
  id: 'agent-parts-reviewpanel',
  component: ReviewPanel,
};

export const Default = {
  args: { ...fixtures.default, slots: changes },
  play: async ({ canvasElement }: Play) => {
    await bound(canvasElement);
    await look(canvasElement);
    await expect(firstOf(canvasElement, 'section')).toHaveAccessibleName(
      'Count only the open orders',
    );
    await expect(fileButton(canvasElement, 'src/report.ts')).toHaveAttribute(
      'aria-current',
      'true',
    );
    await expect(fileButton(canvasElement, 'src/report.ts')).toHaveAccessibleName(
      'src/report.ts Added 4 Removed 1',
    );
    await expect(fileButton(canvasElement, 'src/report.test.ts')).toHaveAccessibleName(
      'src/report.test.ts Added 12 Removed 0',
    );
    await expect(commit(canvasElement)).toBeVisible();
  },
};

export const Commit = {
  args: Default.args,
  play: async ({ canvasElement }: Play) => {
    await bound(canvasElement);
    const shown: unknown[] = [];
    canvasElement.addEventListener('showFile', (event) =>
      shown.push((event as CustomEvent).detail),
    );
    await userEvent.tab();
    await expect(fileButton(canvasElement, 'src/report.ts')).toHaveFocus();
    await userEvent.tab();
    await expect(fileButton(canvasElement, 'src/report.test.ts')).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(shown).toEqual([{ file: 'src/report.test.ts' }]);
    await expect(fileButton(canvasElement, 'src/report.test.ts')).toHaveAttribute(
      'aria-current',
      'true',
    );
    await expect(fileButton(canvasElement, 'src/report.ts')).not.toHaveAttribute('aria-current');
    await expect(fileButton(canvasElement, 'src/report.test.ts')).toHaveFocus();
    await userEvent.tab();
    await expect(firstOf(canvasElement, '[data-value="accept"]')).toHaveFocus();
    await userEvent.tab();
    await userEvent.tab();
    await userEvent.tab();
    await expect(commit(canvasElement)).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(firstOf(canvasElement, 'h3')).toHaveFocus();
    await nextFrame();
    await expect(firstOf(canvasElement, '.ui-review-panel > [data-ui-status]')).toHaveTextContent(
      'Committed',
    );
    await expect(firstOf(canvasElement, '.ui-review-panel > [data-ui-status]')).toBeVisible();
    await expect(firstOf(canvasElement, '[data-ui-changes]')).not.toBeVisible();
    await expect(commit(canvasElement)).not.toBeVisible();
    await expect(firstOf(canvasElement, '[data-ui-file-text]')).toBeVisible();
    await expect(canvasElement.querySelector('dialog')).toBeNull();
  },
};

export const Closed = {
  args: { ...fixtures.closed, slots: changes },
  play: async ({ canvasElement }: Play) => {
    reviewFlow.bindReviewPanels(canvasElement);
    await expect(canvasElement.querySelector('button')).toBeNull();
    await expect(canvasElement.querySelector('.ui-inline-diff')).toBeNull();
    const status = firstOf(canvasElement, '.ui-review-panel > [data-ui-status]');
    await expect(status).toHaveTextContent('Committed');
    await expect(getComputedStyle(status).color).toBe(tokenRgb('--ui-color-muted'));
    await expect(getComputedStyle(status).fontSize).toBe('13px');
    const panel = firstOf(canvasElement, '.ui-review-panel');
    canvasElement.dataset.mode = 'print';
    await expect(getComputedStyle(panel).borderTopWidth).toBe('1px');
    await expect(getComputedStyle(panel).paddingLeft).toBe('20px');
    delete canvasElement.dataset.mode;
  },
};

export const Single = {
  args: {
    ...fixtures.default,
    files: [{ file: 'src/report.ts', added: 4, removed: 1 }],
    slots: changes,
  },
  play: async ({ canvasElement }: Play) => {
    await bound(canvasElement);
    await expect(canvasElement.querySelectorAll('ul > li > button[data-value]')).toHaveLength(1);
    await expect(fileButton(canvasElement, 'src/report.ts')).toHaveAttribute(
      'aria-current',
      'true',
    );
    await expect(commit(canvasElement)).toBeVisible();
  },
};

export const Long = {
  args: { ...fixtures.long, slots: changes },
  play: async ({ canvasElement }: Play) => {
    await bound(canvasElement);
    canvasElement.style.inlineSize = '320px';
    const panel = firstOf(canvasElement, '.ui-review-panel');
    await expect(panel.getBoundingClientRect().width).toBeLessThanOrEqual(320);
    await expect(panel.scrollWidth).toBeLessThanOrEqual(panel.clientWidth);
    await expect(firstOf(canvasElement, 'h3').getBoundingClientRect().height).toBeGreaterThan(26);
    for (const button of canvasElement.querySelectorAll<HTMLElement>(
      'ul > li > button[data-value]',
    )) {
      await expect(button.scrollWidth).toBeLessThanOrEqual(button.clientWidth);
      const box = getComputedStyle(button);
      await expect(box.paddingTop).toBe('3px');
      await expect(button.getBoundingClientRect().height).toBeGreaterThanOrEqual(34);
    }
    await expect(canvasElement.querySelectorAll('ul > li > button[data-value]')).toHaveLength(10);
  },
};
