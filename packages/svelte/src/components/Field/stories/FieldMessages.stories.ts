import { formMessages } from '@odere-pro/ui-components-kit-core';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { expect } from 'storybook/test';
import FormMessages from '../../../test/FormMessages.svelte';

type Play = { canvasElement: HTMLElement };

const partsOf = (root: Element, from: string) => [
  ...firstOf(root, `[data-from="${from}"]`).querySelectorAll<HTMLElement>(
    ':scope > :not(script, style)',
  ),
];

const markupOf = (part: HTMLElement): string => {
  const copy = part.cloneNode(true) as HTMLElement;
  for (const script of copy.querySelectorAll('script')) script.remove();
  const elements = [copy, ...copy.querySelectorAll('*')];
  const ids = elements.map(({ id }) => id).filter((id) => id !== '');
  const idsOf = (value: string) =>
    value
      .split(' ')
      .map((word) => (ids.includes(word) ? `id-${String(ids.indexOf(word))}` : word))
      .join(' ')
      .replace(/^(server|script)-/, '');
  for (const element of elements) {
    const attributes = [...element.attributes]
      .filter(({ name }) => name !== 'data-text' && !name.startsWith('data-astro-'))
      .map(({ name, value }) => [name, idsOf(value)] as const)
      .toSorted(([a], [b]) => a.localeCompare(b));
    for (const { name } of [...element.attributes]) element.removeAttribute(name);
    for (const [name, value] of attributes) element.setAttribute(name, value);
  }
  return copy.outerHTML.replaceAll(/>\s+</g, '><');
};

export default {
  title: 'Components/Forms/Field (text input)/Messages',
  id: 'components-field-messages',
  component: FormMessages,
  tags: ['visual-none'],
};

export const HiddenMessageTakesNoSpace = {
  play: async ({ canvasElement }: Play) => {
    for (const part of partsOf(canvasElement, 'script')) {
      const { height } = part.getBoundingClientRect();
      firstOf(part, ':scope > [data-part="message"]').remove();
      await expect([part.className, part.getBoundingClientRect().height]).toEqual([
        part.className,
        height,
      ]);
    }
  },
};

export const FromAScript = {
  play: async ({ canvasElement }: Play) => {
    const rendered = partsOf(canvasElement, 'server');
    const parts = partsOf(canvasElement, 'script');
    await expect([rendered.length, parts.length]).toEqual([8, 8]);
    for (const [index, part] of parts.entries()) {
      const control = firstOf<HTMLElement>(part, 'input, textarea, select');
      const text = part.dataset.text ?? '';
      const message = firstOf<HTMLElement>(part, '[data-part="message"]');
      const before = markupOf(part);
      await expect(message).not.toBeVisible();
      formMessages.setMessage(control, text);
      await expect(message).toBeVisible();
      await expect(markupOf(part)).toBe(markupOf(rendered[index] as HTMLElement));
      formMessages.setMessage(control);
      await expect(message).not.toBeVisible();
      await expect(markupOf(part)).toBe(before);
      formMessages.setMessage(control, text);
    }
  },
};
