import { expect, userEvent, waitFor } from 'storybook/test';
import { firstOf, tokenOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { nextFrame } from '@odere-pro/ui-components-kit-test-kit/wait.ts';
import { startComponentScripts, stopComponentScripts } from '../../test/component-scripts.ts';
import { bindKit } from './bind.ts';
import InspectParts from './example/InspectParts.svelte';

type Play = { canvasElement: HTMLElement };

const all = (root: Element, selector: string) => [...root.querySelectorAll<HTMLElement>(selector)];

const toolOf = (canvas: HTMLElement, label: string) =>
  firstOf<HTMLElement>(canvas, `[aria-label="Inspect: ${label}"]`);
const dialogTool = (canvas: HTMLElement) => toolOf(canvas, 'A dialog with 2 buttons');
const button = (canvas: HTMLElement, value: string) =>
  firstOf<HTMLElement>(dialogTool(canvas), `dialog [data-value="${value}"]`);

const numbers = (tool: HTMLElement): number[] =>
  all(tool, '[data-kit-shape^="number"]')
    .map((label) => Number(label.textContent))
    .sort((a, b) => a - b);

const fact = (tool: HTMLElement, term: string): string => {
  const row = all(tool, '[data-kit-facts] > div').find(
    (each) => each.querySelector('dt')?.textContent === term,
  );
  return all(row ?? tool, 'dd')
    .map((value) => value.textContent)
    .join('; ');
};

const overlap = (first: Element, second: Element): boolean => {
  const [a, b] = [first.getBoundingClientRect(), second.getBoundingClientRect()];
  return a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
};

const labelsAreApart = async (tool: HTMLElement) => {
  const labels = all(tool, '[data-kit-shape^="number"]');
  const stage = firstOf(tool, '.kit-inspect-stage').getBoundingClientRect();
  for (const [index, label] of labels.entries()) {
    const box = label.getBoundingClientRect();
    await expect(box.left).toBeGreaterThanOrEqual(stage.left);
    await expect(box.right).toBeLessThanOrEqual(stage.right);
    await expect(box.bottom).toBeLessThanOrEqual(stage.bottom);
    for (const other of labels.slice(index + 1)) await expect(overlap(label, other)).toBe(false);
  }
};

const test = (check: (canvas: HTMLElement) => Promise<void>) => ({
  tags: ['!dev', 'visual-none'],
  play: async ({ canvasElement }: Play) => {
    bindKit(canvasElement);
    await check(canvasElement);
  },
});

export default {
  title: 'Guide/00 Kit inspect',
  component: InspectParts,
  parameters: { layout: 'fullscreen' },
};

export const Parts = {
  play: async ({ canvasElement }: Play) => {
    bindKit(canvasElement);
    const tool = dialogTool(canvasElement);
    await waitFor(() => expect(numbers(tool)).toEqual([8, 13, 21, 34, 34, 34, 34]));
    await expect(fact(tool, 'Padding')).toBe('34 px on each side space.6');
    await expect(fact(tool, 'Gap inside')).toContain(
      '8 px between the button "Cancel" and the button "Delete the run" space.3',
    );
    await expect(fact(tool, 'Gap inside')).toContain(
      '21 px between the text and the buttons space.5',
    );
    await expect(fact(tool, 'Corner')).toBe('21 px radius.dialog');
    await expect(fact(tool, 'Font')).toContain('type.h3');
    await expect(fact(tool, 'Fill')).toBe(
      `${tokenOf('--ui-color-surface').toUpperCase()} color.surface`,
    );
    for (const each of all(canvasElement, '[data-kit-inspect]')) await labelsAreApart(each);
  },
};

export const Pointer = test(async (canvasElement) => {
  const tool = dialogTool(canvasElement);
  await userEvent.hover(button(canvasElement, 'dismiss'));
  await waitFor(() => expect(fact(tool, 'Size')).toContain('34 px high height.control'));
  await expect(numbers(tool)).toEqual([8, 13, 13, 21, 34]);
  await expect(fact(tool, 'Gap outside')).toContain(
    '8 px on the right, to Button "Delete the run"',
  );
  await expect(fact(tool, 'Gap outside')).toContain('21 px above, to Dialog: text');
  await expect(fact(tool, 'Gap outside')).toContain('34 px below, to the edge of Dialog');
  await labelsAreApart(tool);
});

export const Keyboard = test(async (canvasElement) => {
  const tool = dialogTool(canvasElement);
  const select = firstOf<HTMLSelectElement>(tool, '[data-kit-choice] select');
  button(canvasElement, 'dismiss').focus();
  await waitFor(() => expect(select.selectedOptions[0]?.text).toBe('Button "Cancel"'));
  await userEvent.tab();
  await expect(button(canvasElement, 'confirm')).toHaveFocus();
  await waitFor(() => expect(select.selectedOptions[0]?.text).toBe('Button "Delete the run"'));
  await expect(fact(tool, 'Fill')).toContain('color.seal');
  await expect(select).toHaveAccessibleName('Piece');
  await userEvent.selectOptions(select, 'Dialog: title');
  await expect(fact(tool, 'Font')).toContain('H3: 26 px');
});

export const EachPieceHasItsName = test(async (canvasElement) => {
  for (const tool of all(canvasElement, '[data-kit-inspect]')) {
    const select = firstOf<HTMLSelectElement>(tool, '[data-kit-choice] select');
    const names = [...select.options].map(({ text }) => text);
    await expect(new Set(names).size).toBe(names.length);
  }
  const table = toolOf(canvasElement, 'A table');
  const select = firstOf<HTMLSelectElement>(table, '[data-kit-choice] select');
  await userEvent.selectOptions(select, 'Table: header cell 3');
  const edge = firstOf(table, '[data-kit-shape="edge"]').getBoundingClientRect();
  const cell = all(table, 'thead th')[2]?.getBoundingClientRect();
  await expect(edge.left).toBeCloseTo(cell?.left ?? 0, 0);
});

export const TheListStaysWhenThePartChanges = test(async (canvasElement) => {
  const tool = dialogTool(canvasElement);
  const [first] = firstOf<HTMLSelectElement>(tool, '[data-kit-choice] select').options;
  firstOf(tool, 'dialog').toggleAttribute('data-changed');
  await nextFrame();
  await expect(first?.isConnected).toBe(true);
});

export const NumbersStayNextToTheComponent = test(async (canvasElement) => {
  const tool = toolOf(canvasElement, 'A menu');
  const list = firstOf(tool, '[role="menu"]').getBoundingClientRect();
  const outside = all(tool, '[data-kit-shape="number-outside"]');
  await expect(outside.length).toBeGreaterThan(0);
  for (const label of outside)
    await expect(label.getBoundingClientRect().left - list.right).toBeLessThan(21);
});

export const SwitchedOff = test(async (canvasElement) => {
  const tool = dialogTool(canvasElement);
  const dialog = firstOf<HTMLDialogElement>(tool, 'dialog');
  const size = () => [dialog.offsetWidth, dialog.offsetHeight];
  await document.fonts.ready;
  const before = size();
  const toggle = firstOf<HTMLInputElement>(tool, '[data-kit-switch] input');
  await userEvent.click(toggle);
  await nextFrame();
  await expect(firstOf(tool, '[data-kit-layer]')).not.toBeVisible();
  await expect(firstOf(tool, '[data-kit-facts]')).not.toBeVisible();
  await expect(size()).toEqual(before);
  await userEvent.click(toggle);
  await expect(firstOf(tool, '[data-kit-facts]')).toBeVisible();
});

export const PartStillWorks = test(async (canvasElement) => {
  const dismiss = button(canvasElement, 'dismiss');
  dismiss.scrollIntoView({ block: 'center' });
  const { left, top, width, height } = dismiss.getBoundingClientRect();
  const onTop = document.elementFromPoint(left + width / 2, top + height / 2);
  await expect(dismiss.contains(onTop)).toBe(true);
  const dialog = firstOf<HTMLDialogElement>(dialogTool(canvasElement), 'dialog');
  dialog.close();
  await waitFor(() => expect(dialog).toBeVisible());
  const input = firstOf<HTMLInputElement>(
    toolOf(canvasElement, 'A field'),
    '[data-kit-part] input',
  );
  await userEvent.type(input, '7');
  await expect(input).toHaveValue('agent-27');
  const box = firstOf<HTMLInputElement>(
    toolOf(canvasElement, 'A check box'),
    '[data-kit-part] input',
  );
  await userEvent.click(box);
  await expect(box).not.toBeChecked();
  const listed = all(toolOf(canvasElement, 'A check box'), '[data-kit-choice] option');
  await expect(listed.map((option) => option.textContent)).toEqual([
    'Checkbox',
    'Checkbox: control',
  ]);
});

export const SmallWidth = test(async (canvasElement) => {
  canvasElement.style.inlineSize = 'min(390px, 100%)';
  await nextFrame();
  await nextFrame();
  for (const tool of all(canvasElement, '[data-kit-inspect]')) {
    await labelsAreApart(tool);
    await expect(tool.scrollWidth).toBeLessThanOrEqual(tool.clientWidth);
  }
});

export const StartsAgainAtItsOwnHeight = {
  tags: ['!dev', 'visual-none'],
  play: async ({ canvasElement }: Play) => {
    stopComponentScripts();
    const facts = firstOf<HTMLElement>(dialogTool(canvasElement), '[data-kit-facts]');
    canvasElement.style.inlineSize = '390px';
    const stop = bindKit(canvasElement);
    await waitFor(() => expect(facts.style.minBlockSize).not.toBe(''));
    const narrow = facts.offsetHeight;
    stop();
    canvasElement.style.inlineSize = '1200px';
    const leave = bindKit(canvasElement);
    await nextFrame();
    await nextFrame();
    await expect(facts.offsetHeight).toBeLessThan(narrow);
    leave();
    await expect(facts.style.minBlockSize).toBe('');
    startComponentScripts();
    await waitFor(() => expect(facts.style.minBlockSize).not.toBe(''));
  },
};
