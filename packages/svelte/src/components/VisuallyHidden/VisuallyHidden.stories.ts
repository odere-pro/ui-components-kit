import { visuallyHidden } from '@odere-pro/ui-components-kit-core';
import { expect } from 'storybook/test';
import VisuallyHidden from './VisuallyHidden.svelte';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';

type Play = { canvasElement: HTMLElement };

const fixtures = visuallyHidden.fixtures;

const hidden =
  (text: string) =>
  async ({ canvasElement }: Play) => {
    const span = firstOf<HTMLSpanElement>(canvasElement, 'span.ui-visually-hidden');
    const style = getComputedStyle(span);
    const rect = span.getBoundingClientRect();
    await expect(span.textContent).toBe(text);
    await expect(span.hasAttribute('aria-hidden')).toBe(false);
    await expect(style.display).not.toBe('none');
    await expect(style.visibility).toBe('visible');
    await expect(style.position).toBe('absolute');
    await expect(rect.width).toBe(1);
    await expect(rect.height).toBe(1);
    await expect(style.clipPath).toBe('inset(50%)');
    await expect(style.overflow).toBe('hidden');
    await expect(style.whiteSpace).toBe('nowrap');
  };

export default {
  title: 'Components/Text/VisuallyHidden',
  id: 'components-visuallyhidden',
  component: VisuallyHidden,
};

export const Default = { args: fixtures.default, play: hidden(fixtures.default?.text ?? '') };

export const Long = { args: fixtures.long, play: hidden(fixtures.long?.text ?? '') };
