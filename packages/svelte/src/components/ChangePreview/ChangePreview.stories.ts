import { changePreview, previewDecisions } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent } from 'storybook/test';
import ChangePreview from './ChangePreview.svelte';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { nextFrame } from '@odere-pro/ui-components-kit-test-kit/wait.ts';
import { swatchesStayWithTheirValue, swatchFills, swatchLook } from '../../test/swatches.ts';

type Play = { canvasElement: HTMLElement };

const fixtures = changePreview.fixtures;

const action = (root: Element, name: string) =>
  firstOf<HTMLButtonElement>(root, `[data-value="${name}"]`);

const bound = async (root: HTMLElement) => {
  previewDecisions.bindChangePreviews(root);
  await expect(firstOf<HTMLElement>(root, '[data-ui-actions]').hidden).toBe(false);
};

const decided = async (root: HTMLElement, word: string) => {
  await expect(firstOf(root, 'h3')).toHaveFocus();
  const ring = getComputedStyle(firstOf(root, 'h3'));
  await expect(ring.outlineStyle).toBe('solid');
  await expect(ring.outlineWidth).toBe('2px');
  await expect(ring.outlineColor).toBe(tokenRgb('--ui-color-focus'));
  await expect(firstOf(root, 'h3')).toHaveTextContent('Count only the open orders');
  await expect(firstOf(root, '[data-ui-word]')).toBeVisible();
  await expect(firstOf(root, '[data-ui-word]')).toHaveTextContent(word);
  await expect(firstOf(root, '[data-ui-actions]')).not.toBeVisible();
  await agentSays(root, 'done', 'Done');
  await nextFrame();
  await expect(firstOf(root, '[data-ui-status]')).toHaveTextContent(word);
};

const agentSays = async (root: HTMLElement, state: string, text: string) => {
  const line = firstOf<HTMLElement>(root, '.ui-change-preview > .ui-agent-line');
  await expect(line).toHaveAttribute('data-state', state);
  await expect(line).toBeVisible();
  await expect(firstOf(line, '[data-part="state"]')).toHaveTextContent(text);
};

const quietWord = async (root: HTMLElement) => {
  const word = getComputedStyle(firstOf(root, '[data-ui-word]'));
  await expect(word.color).toBe(tokenRgb('--ui-color-muted'));
  await expect(word.fontSize).toBe('13px');
  await expect(word.lineHeight).toBe('21px');
};

const look = async (root: HTMLElement) => {
  const card = getComputedStyle(firstOf(root, '.ui-change-preview'));
  await expect(card.backgroundColor).toBe(tokenRgb('--ui-color-surface'));
  await expect(card.paddingLeft).toBe('21px');
  await expect(card.borderTopLeftRadius).toBe('13px');
  await expect(card.borderTopWidth).toBe('0px');
  const heading = getComputedStyle(firstOf(root, 'h3'));
  await expect(heading.fontSize).toBe('16px');
  await expect(heading.fontWeight).toBe('500');
  await expect(heading.lineHeight).toBe('26px');
  await expect(heading.marginTop).toBe('0px');
  await expect(getComputedStyle(firstOf(root, 'header')).rowGap).toBe('8px');
  const line = getComputedStyle(firstOf(root, 'li[data-change="removed"]'));
  await expect(line.fontFamily).toMatch(/^"?Fragment Mono/);
  await expect(line.fontSize).toBe('13px');
  await expect(line.backgroundColor).toBe(tokenRgb('--ui-color-agent-error-wash'));
  await expect(line.textDecorationLine).toBe('none');
  const code = getComputedStyle(firstOf(root, 'li[data-change="removed"] > code'));
  await expect(code.textDecorationLine).toBe('line-through');
  const added = getComputedStyle(firstOf(root, 'li[data-change="added"]'));
  await expect(added.backgroundColor).toBe(tokenRgb('--ui-color-agent-done-wash'));
  const box = getComputedStyle(firstOf(root, '.ui-change-preview > ol'));
  await expect(box.backgroundColor).toBe(tokenRgb('--ui-color-page'));
  await expect(box.borderTopWidth).toBe('1px');
  await expect(box.borderTopLeftRadius).toBe('8px');
  const same = getComputedStyle(firstOf(root, 'li[data-change="same"]'));
  await expect(same.backgroundColor).toBe('rgba(0, 0, 0, 0)');
  await expect(same.color).toBe(tokenRgb('--ui-color-muted'));
  await expect(firstOf(action(root, 'apply'), 'svg').getBoundingClientRect().width).toBe(16);
  const apply = getComputedStyle(action(root, 'apply'));
  await expect(apply.backgroundColor).toBe(tokenRgb('--ui-color-seal'));
  await expect(apply.color).toBe(tokenRgb('--ui-color-on-seal'));
  await expect(apply.minHeight).toBe('34px');
  await expect(getComputedStyle(action(root, 'discard')).color).toBe(tokenRgb('--ui-color-text'));
  const target = action(root, 'discard').getBoundingClientRect();
  await expect(target.width).toBeGreaterThanOrEqual(24);
  await expect(target.height).toBeGreaterThanOrEqual(34);
  await expect(getComputedStyle(firstOf(root, '[data-ui-actions]')).columnGap).toBe('8px');
};

const firstState = async (root: HTMLElement) => {
  await expect(root.querySelector('[data-decision]')).toBeNull();
  await expect(action(root, 'apply')).toBeVisible();
  await expect(action(root, 'discard')).toBeVisible();
  await expect(firstOf(root, '[data-ui-word]')).not.toBeVisible();
  await expect(firstOf(root, '[data-ui-status]')).toBeEmptyDOMElement();
};

export default {
  title: 'Compositions/Agent/ChangePreview',
  id: 'agent-parts-changepreview',
  component: ChangePreview,
};

export const Default = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    await bound(canvasElement);
    await look(canvasElement);
    const section = firstOf(canvasElement, 'section');
    await expect(section).toHaveAccessibleName('Count only the open orders');
    await expect(action(canvasElement, 'apply')).toHaveAccessibleDescription(
      'Count only the open orders',
    );
    await expect(firstOf(canvasElement, 'li[data-change="added"]')).toHaveTextContent(/^\+ Added/);
    await firstState(canvasElement);
    await agentSays(canvasElement, 'waiting-for-input', 'Waiting for input');
    const line = firstOf(canvasElement, '.ui-agent-line').getBoundingClientRect();
    const header = firstOf(canvasElement, 'header').getBoundingClientRect();
    await expect(header.top - line.bottom).toBe(13);
    await expect(canvasElement.querySelectorAll('li')).toHaveLength(4);
  },
};

export const DiscardChange = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    await bound(canvasElement);
    const heard: string[] = [];
    for (const type of ['apply', 'discard']) {
      canvasElement.addEventListener(type, () => heard.push(type));
    }
    await userEvent.tab();
    await expect(action(canvasElement, 'apply')).toHaveFocus();
    await userEvent.tab();
    await expect(action(canvasElement, 'discard')).toHaveFocus();
    await userEvent.keyboard(' ');
    await expect(heard).toEqual(['discard']);
    await decided(canvasElement, 'Discarded');
    await quietWord(canvasElement);
    await expect(canvasElement.querySelectorAll('li')).toHaveLength(4);
  },
};

export const Long = {
  args: fixtures.long,
  play: async ({ canvasElement }: Play) => {
    await bound(canvasElement);
    canvasElement.style.inlineSize = '320px';
    const card = firstOf(canvasElement, '.ui-change-preview');
    await expect(card.getBoundingClientRect().width).toBeLessThanOrEqual(320);
    await expect(card.scrollWidth).toBeLessThanOrEqual(card.clientWidth);
    const line = firstOf(canvasElement, 'li');
    await expect(line.getBoundingClientRect().height).toBeGreaterThan(26);
  },
};

export const AddOnly = {
  args: {
    ...fixtures.default,
    agentLine: undefined,
    lines: (fixtures.default?.lines ?? []).map((line) => ({ ...line, change: 'added' as const })),
  },
  play: async ({ canvasElement }: Play) => {
    await bound(canvasElement);
    await expect(canvasElement.querySelectorAll('li[data-change="added"]')).toHaveLength(4);
    await expect(canvasElement.querySelectorAll('.ui-button[data-seal]')).toHaveLength(1);
    await expect(canvasElement.querySelector('.ui-agent-line')).toBeNull();
    await firstState(canvasElement);
  },
};

export const ApplyChange = {
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    await bound(canvasElement);
    canvasElement.addEventListener('apply', (event) => event.preventDefault(), { once: true });
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    await expect(action(canvasElement, 'apply')).toHaveFocus();
    await expect(firstOf(canvasElement, '[data-ui-word]')).not.toBeVisible();
    await userEvent.keyboard('{Enter}');
    await decided(canvasElement, 'Applied');
  },
};

const decidedStory =
  (word: string) =>
  async ({ canvasElement }: Play) => {
    previewDecisions.bindChangePreviews(canvasElement);
    await expect(canvasElement.querySelector('button')).toBeNull();
    await expect(firstOf(canvasElement, '[data-ui-word]')).toHaveTextContent(word);
    await agentSays(canvasElement, 'done', 'Done');
    await quietWord(canvasElement);
    const card = firstOf(canvasElement, '.ui-change-preview');
    await expect(getComputedStyle(card).borderTopWidth).toBe('0px');
    canvasElement.dataset.mode = 'print';
    await expect(getComputedStyle(card).borderTopWidth).toBe('1px');
    await expect(getComputedStyle(card).paddingLeft).toBe('20px');
    delete canvasElement.dataset.mode;
  };

export const Accepted = {
  args: fixtures.accepted,
  play: decidedStory('Applied'),
};

export const Rejected = {
  args: fixtures.rejected,
  play: decidedStory('Discarded'),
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
      (fixtures.colours?.lines ?? []).map(({ text }) => text),
    );
    await swatchesStayWithTheirValue(canvasElement);
  },
};
