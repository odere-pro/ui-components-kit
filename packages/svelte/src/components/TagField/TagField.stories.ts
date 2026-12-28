import { entryList, tagField } from '@odere-pro/ui-components-kit-core';
import { dismiss16 } from '@odere-pro/ui-components-kit-icons';
import { printOn } from '@odere-pro/ui-components-kit-test-kit/colour.ts';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { gapBetween, reflowsAt } from '@odere-pro/ui-components-kit-test-kit/layout.ts';
import { nextFrame, settled } from '@odere-pro/ui-components-kit-test-kit/wait.ts';
import { expect, userEvent, within } from 'storybook/test';
import { stopComponentScripts } from '../../test/component-scripts.ts';
import {
  controlOf,
  disabledLook,
  focused,
  invalidLook,
  look,
  partOf,
  type Play,
} from '../../test/form-control.ts';
import TagField from './TagField.svelte';

const { fixtures } = tagField;

const bound = async (canvas: HTMLElement) => {
  await document.fonts.ready;
  stopComponentScripts();
  entryList.bindEntryLists(canvas, dismiss16);
  return controlOf(canvas) as HTMLInputElement;
};

const buttons = (canvas: HTMLElement) => [
  ...canvas.querySelectorAll<HTMLElement>('[data-part="entry"] > button'),
];
const texts = (canvas: HTMLElement) => buttons(canvas).map((button) => button.textContent?.trim());
const says = async (canvas: HTMLElement, text: string) => {
  await nextFrame();
  await expect(partOf(canvas, 'status')).toHaveTextContent(text);
};

export default {
  title: 'Compositions/Forms/TagField',
  id: 'components-tagfield',
  component: TagField,
};

export const Default = {
  args: fixtures.default,
  play: async (play: Play) => {
    const { canvasElement } = play;
    const input = await bound(canvasElement);
    await look(play);
    await expect(input).toHaveValue('');
    await expect(texts(canvasElement)).toEqual(fixtures.default.values);
    const add = partOf(canvasElement, 'add').getBoundingClientRect();
    await expect(add.height).toBe(34);
    await expect(Math.round(add.left - input.getBoundingClientRect().right)).toBe(8);
    await expect(gapBetween(partOf(canvasElement, 'help'), partOf(canvasElement, 'entries'))).toBe(
      8,
    );
    const [first, second] = buttons(canvasElement);
    if (!first || !second) throw new Error('no 2 entries in the story');
    await expect(first).toHaveAccessibleName('Remove Deliveries');
    await expect(first.getBoundingClientRect().height).toBe(34);
    await expect(getComputedStyle(first).borderTopLeftRadius).toBe('8px');
    await expect(
      Math.round(second.getBoundingClientRect().left - first.getBoundingClientRect().right),
    ).toBe(8);
    const icon = firstOf<SVGElement>(first, 'svg').getBoundingClientRect();
    const label = partOf(first, 'label').getBoundingClientRect();
    await expect(Math.round(icon.left - label.right)).toBe(5);
    await expect(within(canvasElement).getByRole('list')).toHaveAccessibleName('Subjects');
  },
};

export const Empty = {
  args: fixtures.empty,
  play: async (play: Play) => {
    await bound(play.canvasElement);
    await expect(partOf(play.canvasElement, 'entries')).not.toBeVisible();
    await focused(play);
  },
};

export const Suggestions = {
  args: fixtures.suggestions,
  play: async ({ canvasElement }: Play) => {
    const input = await bound(canvasElement);
    canvasElement.style.minBlockSize = '420px';
    await userEvent.click(input);
    const shown = () =>
      within(canvasElement)
        .queryAllByRole('option')
        .map(({ textContent }) => textContent);
    await expect(shown()).toEqual(['Göteborg', 'Lund', 'Uppsala', 'Örebro']);
    await userEvent.type(input, 'lu');
    await userEvent.keyboard('{ArrowDown}{Enter}');
    await expect(texts(canvasElement)).toEqual(['Stockholm', 'Malmö', 'Lund']);
    await expect(partOf(canvasElement, 'panel')).not.toBeVisible();
    await expect(input).toHaveFocus();
    await says(canvasElement, 'Lund is added.');
    await userEvent.click(input);
    await expect(shown()).toEqual(['Göteborg', 'Uppsala', 'Örebro']);
  },
};

export const Invalid = {
  args: fixtures.invalid,
  play: async (play: Play) => {
    const input = await bound(play.canvasElement);
    await invalidLook(play);
    await expect(input).toBeInvalid();
  },
};

export const Required = {
  args: fixtures.required,
  play: async ({ canvasElement }: Play) => {
    const input = await bound(canvasElement);
    await expect(input.checkValidity()).toBe(false);
    await userEvent.type(input, 'Returns{Enter}');
    await expect(input.checkValidity()).toBe(true);
    await expect(input.required).toBe(false);
  },
};

export const Disabled = {
  args: fixtures.disabled,
  play: async (play: Play) => {
    const { canvasElement } = play;
    await bound(canvasElement);
    await disabledLook(play);
    await expect(getComputedStyle(partOf(canvasElement, 'add')).opacity).toBe('1');
    for (const button of buttons(canvasElement)) {
      await expect(button).toBeDisabled();
      await expect(getComputedStyle(button).opacity).toBe('0.4');
    }
  },
};

export const Long = {
  args: fixtures.long,
  play: async ({ canvasElement }: Play) => {
    await bound(canvasElement);
    await reflowsAt(canvasElement, 320);
    await expect(buttons(canvasElement)).toHaveLength(12);
    const long = buttons(canvasElement)[3];
    await expect(long?.getBoundingClientRect().height).toBeGreaterThan(60);
  },
};

export const Keyboard = {
  tags: ['visual-none'],
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    const input = await bound(canvasElement);
    await userEvent.type(input, ' Lund {Enter}');
    await expect(texts(canvasElement)).toEqual(['Deliveries', 'Returns', 'Opening hours', 'Lund']);
    await expect(input).toHaveValue('');
    await userEvent.keyboard('{Backspace}');
    await expect(buttons(canvasElement)).toHaveLength(4);
    await expect(document.activeElement).toHaveAccessibleName('Remove Lund');
    const style = getComputedStyle(document.activeElement as HTMLElement);
    await expect(style.outlineColor).toBe(tokenRgb('--ui-color-focus'));
    await userEvent.keyboard('{Backspace}');
    await expect(document.activeElement).toHaveAccessibleName('Remove Opening hours');
    await says(canvasElement, 'Lund is removed.');
    buttons(canvasElement)[0]?.focus();
    await userEvent.keyboard('{Delete}');
    await expect(document.activeElement).toHaveAccessibleName('Remove Returns');
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard(' ');
    await expect(input).toHaveFocus();
    await expect(partOf(canvasElement, 'entries')).not.toBeVisible();
  },
};

export const Refused = {
  tags: ['visual-none'],
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    const input = await bound(canvasElement);
    const root = firstOf<HTMLElement>(canvasElement, '.ui-tag-field');
    const refuse = (event: Event) => event.preventDefault();
    root.addEventListener('addEntry', refuse, { once: true });
    await userEvent.type(input, 'Lund{Enter}');
    await expect(texts(canvasElement)).toEqual(fixtures.default.values);
    await expect(input).toHaveValue('Lund');
    entryList.setEntries(root, ['Lund', 'Returns']);
    await expect(texts(canvasElement)).toEqual(['Lund', 'Returns']);
    await expect(input).toHaveValue('');
  },
};

export const Paste = {
  tags: ['visual-none'],
  args: fixtures.empty,
  play: async ({ canvasElement }: Play) => {
    const input = await bound(canvasElement);
    await userEvent.click(input);
    await userEvent.paste('Malmö, Lund, malmo');
    await expect(texts(canvasElement)).toEqual(['Malmö', 'Lund']);
    await says(canvasElement, 'Malmö, Lund is added. malmo is in the list already.');
  },
};

export const Print = {
  tags: ['visual-none'],
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    await bound(canvasElement);
    printOn(canvasElement);
    await expect(partOf(canvasElement, 'box')).not.toBeVisible();
    const [first] = buttons(canvasElement);
    if (!first) throw new Error('no entry in the story');
    await expect(first).toBeVisible();
    await expect(firstOf(first, 'svg')).not.toBeVisible();
    await settled(first);
    await expect(getComputedStyle(first).backgroundColor).toBe('rgba(0, 0, 0, 0)');
  },
};
