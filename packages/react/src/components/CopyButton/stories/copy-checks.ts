import { copy } from '@odere-pro/ui-components-kit-core';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { expect } from 'storybook/test';
import { stopComponentScripts } from '../../../test/component-scripts.ts';

export const button = (root: HTMLElement) =>
  firstOf<HTMLButtonElement>(root, '.ui-copy-button > button');
export const live = (root: HTMLElement) => firstOf<HTMLElement>(root, '[data-ui-copy-live] > span');
export const shown = (root: HTMLElement) =>
  [...button(root).querySelectorAll('svg')].map((icon) => getComputedStyle(icon).display);

export const block = (root: HTMLElement) => firstOf<HTMLElement>(root, '.ui-copy-button');
export const codeBox = (root: HTMLElement) => {
  const range = document.createRange();
  range.selectNodeContents(firstOf(root, '.ui-copy-button > pre'));
  return range.getBoundingClientRect();
};
export const inTheBlock = async (root: HTMLElement) => {
  const box = block(root).getBoundingClientRect();
  const at = button(root).getBoundingClientRect();
  await expect(Math.round(at.top - box.top)).toBe(8);
  await expect(Math.round(box.right - at.right)).toBe(8);
  await expect(box.bottom - at.bottom).toBeGreaterThanOrEqual(8);
  await expect(codeBox(root).right).toBeLessThanOrEqual(at.left);
};
export const underTheBlock = async (root: HTMLElement) => {
  const pre = firstOf(root, '.ui-copy-button > pre').getBoundingClientRect();
  const at = button(root).getBoundingClientRect();
  await expect(Math.round(at.top - pre.bottom)).toBe(8);
  await expect(Math.round(at.right)).toBe(Math.round(pre.right));
  await expect(Math.round(pre.width)).toBe(Math.round(block(root).getBoundingClientRect().width));
};

type TextWriter = copy.TextWriter;

export const written: string[] = [];
export const accepting: TextWriter = { writeText: async (text) => void written.push(text) };
export const refusing: TextWriter = { writeText: () => Promise.reject(new Error('denied')) };

export const bound = async (root: HTMLElement, writer: TextWriter) => {
  stopComponentScripts();
  await expect(button(root).hidden).toBe(true);
  copy.bindCopyButtons(root, writer, { resetMs: 60000, frame: (run) => run() });
  await expect(button(root).hidden).toBe(false);
  const style = getComputedStyle(button(root));
  await expect(style.minHeight).toBe('34px');
  await expect(style.color).toBe(tokenRgb('--ui-color-text'));
  await expect(shown(root)).toEqual(['block', 'none', 'none']);
  const pre = firstOf<HTMLPreElement>(root, '.ui-copy-button > pre');
  await expect(getComputedStyle(pre).paddingLeft).toBe('13px');
  await expect(getComputedStyle(pre).whiteSpace).toBe('pre-wrap');
  const edge = getComputedStyle(block(root), '::before');
  await expect(edge.borderTopColor).toBe(tokenRgb('--ui-color-line'));
  await expect(edge.borderTopWidth).toBe('1px');
  await expect(edge.borderTopLeftRadius).toBe('8px');
  await inTheBlock(root);
};
