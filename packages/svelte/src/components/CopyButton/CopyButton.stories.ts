import { copy, copyButton } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent } from 'storybook/test';
import CopyButton from './CopyButton.svelte';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { stopComponentScripts } from '../../test/component-scripts.ts';

type Play = { canvasElement: HTMLElement };

const fixtures = copyButton.fixtures;
const code = '<pre><code>make check</code></pre>';
const button = (root: HTMLElement) => firstOf<HTMLButtonElement>(root, '.ui-copy-button > button');
const live = (root: HTMLElement) => firstOf<HTMLElement>(root, '[data-ui-copy-live] > span');
const shown = (root: HTMLElement) =>
  [...button(root).querySelectorAll('svg')].map((icon) => getComputedStyle(icon).display);

type TextWriter = copy.TextWriter;

const written: string[] = [];
const accepting: TextWriter = { writeText: async (text) => void written.push(text) };
const refusing: TextWriter = { writeText: () => Promise.reject(new Error('denied')) };

const bound = async (root: HTMLElement, writer: TextWriter) => {
  stopComponentScripts();
  await expect(button(root).hidden).toBe(true);
  copy.bindCopyButtons(root, writer, { resetMs: 60000, frame: (run) => run() });
  await expect(button(root).hidden).toBe(false);
  const style = getComputedStyle(button(root));
  await expect(style.minHeight).toBe('34px');
  await expect(style.color).toBe(tokenRgb('--ui-color-text'));
  await expect(shown(root)).toEqual(['block', 'none', 'none']);
  const pre = firstOf<HTMLPreElement>(root, '.ui-copy-button > pre');
  const box = getComputedStyle(pre);
  await expect(Number.parseFloat(box.paddingLeft) + Number.parseFloat(box.borderLeftWidth)).toBe(
    13,
  );
  await expect(getComputedStyle(pre).whiteSpace).toBe('pre-wrap');
  await expect(getComputedStyle(pre).borderTopColor).toBe(tokenRgb('--ui-color-line'));
  await expect(getComputedStyle(pre).borderTopWidth).toBe('1px');
  await expect(getComputedStyle(pre).borderTopLeftRadius).toBe('8px');
  await expect(button(root).getBoundingClientRect().bottom).toBeLessThanOrEqual(
    pre.getBoundingClientRect().top,
  );
};

export default {
  title: 'Components/Actions/CopyButton',
  id: 'components-copybutton',
  component: CopyButton,
};

export const Default = {
  args: { ...fixtures.default, slots: { default: code } },
  play: async ({ canvasElement }: Play) => {
    await bound(canvasElement, accepting);
    await expect(button(canvasElement).textContent).toBe('Copy');
    const bottom = (selector: string) =>
      firstOf(canvasElement, selector).getBoundingClientRect().bottom;
    await expect(bottom('.ui-copy-button')).toBe(bottom('.ui-copy-button > pre'));
  },
};

export const Copied = {
  args: Default.args,
  play: async ({ canvasElement }: Play) => {
    await bound(canvasElement, accepting);
    await userEvent.click(button(canvasElement));
    await expect(live(canvasElement).textContent).toBe('Copied');
    await expect(written.at(-1)).toBe('make check');
    await expect(button(canvasElement).textContent).toBe('Copied');
    await expect(shown(canvasElement)).toEqual(['none', 'block', 'none']);
  },
};

export const Described = {
  args: { ...fixtures.described, slots: { default: code } },
  play: async ({ canvasElement }: Play) => {
    await bound(canvasElement, accepting);
    await expect(button(canvasElement).textContent).toBe('Copy the check command');
  },
};

export const Long = {
  args: { ...fixtures.long, slots: { default: code } },
  play: async ({ canvasElement }: Play) => {
    await bound(canvasElement, accepting);
    canvasElement.style.inlineSize = '320px';
    await expect(button(canvasElement).textContent).toBe(fixtures.long?.label);
    await expect(button(canvasElement).getBoundingClientRect().width).toBeLessThanOrEqual(320);
  },
};

export const LongCopied = {
  args: Long.args,
  play: async ({ canvasElement }: Play) => {
    await bound(canvasElement, accepting);
    canvasElement.style.inlineSize = '320px';
    await userEvent.click(button(canvasElement));
    await expect(live(canvasElement).textContent).toBe(fixtures.long?.done);
    await expect(button(canvasElement).getBoundingClientRect().width).toBeLessThanOrEqual(320);
  },
};

export const WideCode = {
  args: {
    ...fixtures.default,
    slots: {
      default:
        '<pre><code>node scripts/spec-check.mjs specs/Badge.md specs/Button.md specs/CopyButton.md specs/Kicker.md specs/Lead.md specs/Link.md</code></pre>',
    },
  },
  play: async ({ canvasElement }: Play) => {
    await bound(canvasElement, accepting);
    canvasElement.style.inlineSize = '320px';
    const pre = firstOf<HTMLPreElement>(canvasElement, '.ui-copy-button > pre');
    await expect(pre.scrollWidth).toBeLessThanOrEqual(pre.clientWidth);
    await expect(pre.getBoundingClientRect().height).toBeGreaterThan(60);
  },
};

export const WriteRefused = {
  args: { ...fixtures.default, slots: { default: code } },
  play: async ({ canvasElement }: Play) => {
    await bound(canvasElement, refusing);
    await userEvent.click(button(canvasElement));
    await expect(live(canvasElement).textContent).toBe('Error: Select the text');
    await expect(button(canvasElement).textContent).toBe('Error: Select the text');
    await expect(button(canvasElement).dataset.state).toBe('error');
    await expect(shown(canvasElement)).toEqual(['none', 'none', 'block']);
    await expect(button(canvasElement)).toHaveFocus();
  },
};

export const NoCode = {
  args: { ...fixtures.default, slots: { default: '<p>make check</p>' } },
  play: async ({ canvasElement }: Play) => {
    stopComponentScripts();
    copy.bindCopyButtons(canvasElement, accepting);
    await expect(button(canvasElement).hidden).toBe(true);
    await expect(getComputedStyle(button(canvasElement)).display).toBe('none');
    const start = (selector: string) =>
      firstOf(canvasElement, selector).getBoundingClientRect().left;
    await expect(start('.ui-copy-button > p')).toBe(start('.ui-copy-button'));
  },
};
