import { copy, copyButton } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent } from 'storybook/test';
import { stopComponentScripts } from '../../test/component-scripts.ts';
import CopyButton from './CopyButton.svelte';
import { contrastOn } from '@odere-pro/ui-components-kit-test-kit/colour.ts';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import ColouredCode from './stories/ColouredCode.svelte';
import {
  accepting,
  block,
  bound,
  button,
  codeBox,
  inTheBlock,
  live,
  refusing,
  shown,
  underTheBlock,
  written,
} from './stories/copy-checks.ts';

type Play = { canvasElement: HTMLElement };

const fixtures = copyButton.fixtures;
const code = '<pre><code>make check</code></pre>';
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
    const box = block(canvasElement).getBoundingClientRect();
    await expect(box.height).toBe(52);
    await expect(box.bottom - button(canvasElement).getBoundingClientRect().bottom).toBe(10);
  },
};

export const Copied = {
  args: Default.args,
  play: async ({ canvasElement }: Play) => {
    await bound(canvasElement, accepting);
    const { left } = button(canvasElement).getBoundingClientRect();
    await userEvent.click(button(canvasElement));
    await expect(button(canvasElement).getBoundingClientRect().left).toBe(left);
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
    await inTheBlock(canvasElement);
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
    await inTheBlock(canvasElement);
    button(canvasElement).dataset.state = 'error';
    await underTheBlock(canvasElement);
    delete button(canvasElement).dataset.state;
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
    await underTheBlock(canvasElement);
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

export const CodeColours = {
  args: {
    ...fixtures.default,
    slots: { default: { component: ColouredCode } },
  },
  play: async ({ canvasElement }: Play) => {
    await bound(canvasElement, accepting);
    const ground = tokenRgb('--ui-color-page');
    for (const part of ['comment', 'name', 'string', 'option']) {
      const { color } = getComputedStyle(firstOf(canvasElement, `[data-code="${part}"]`));
      await expect(color).toBe(tokenRgb(`--ui-color-code-${part}`));
      await expect(contrastOn(color, ground)).toBeGreaterThanOrEqual(4.5);
    }
    await expect(getComputedStyle(firstOf(canvasElement, 'code')).color).toBe(
      tokenRgb('--ui-color-text'),
    );
    await userEvent.click(button(canvasElement));
    await expect(written.at(-1)).toBe('# Check one spec\nmake spec one NAME="Badge" --quiet');
  },
};

export const Language = {
  args: { ...fixtures.default, language: 'bash', slots: { default: code } },
  play: async ({ canvasElement }: Play) => {
    await bound(canvasElement, accepting);
    const language = firstOf<HTMLElement>(canvasElement, '[data-part="language"]');
    const at = language.getBoundingClientRect();
    const box = block(canvasElement).getBoundingClientRect();
    await expect(language).toHaveTextContent('bash');
    await expect(Math.round(at.left - box.left)).toBe(8);
    await expect(at.top).toBeLessThan(box.top);
    await expect(at.bottom).toBeGreaterThan(box.top);
    await expect(at.bottom).toBeLessThanOrEqual(codeBox(canvasElement).top);
    await expect(getComputedStyle(language).color).toBe(tokenRgb('--ui-color-muted'));
    await userEvent.click(button(canvasElement));
    await expect(written.at(-1)).toBe('make check');
  },
};

export const LabelHidden = {
  args: { ...fixtures.labelHidden, slots: { default: code } },
  play: async ({ canvasElement }: Play) => {
    await bound(canvasElement, accepting);
    await expect(button(canvasElement)).toHaveAccessibleName('Copy');
    const { width, height } = button(canvasElement).getBoundingClientRect();
    await expect([width, height]).toEqual([34, 34]);
    await userEvent.click(button(canvasElement));
    await expect(written.at(-1)).toBe('make check');
  },
};
