import { expect } from 'storybook/test';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { gapBetween } from '@odere-pro/ui-components-kit-test-kit/layout.ts';

const part = (root: Element, name: string) =>
  root.querySelector<HTMLElement>(`:scope > [data-part="${name}"]`);

export const groupOf = (canvas: HTMLElement) =>
  firstOf<HTMLFieldSetElement>(canvas, 'fieldset[data-part="root"]');

export const inputsOf = (canvas: HTMLElement) => [
  ...canvas.querySelectorAll<HTMLInputElement>('input'),
];

export const checkedValues = (canvas: HTMLElement) =>
  inputsOf(canvas)
    .filter(({ checked }) => checked)
    .map(({ value }) => value);

export const groupLook = async (canvas: HTMLElement) => {
  const group = groupOf(canvas);
  const legend = firstOf<HTMLElement>(group, 'legend');
  await expect(group).toHaveAccessibleName(legend.textContent ?? '');
  const style = getComputedStyle(group);
  await expect([style.borderTopWidth, style.paddingLeft, style.marginLeft]).toEqual([
    '0px',
    '0px',
    '0px',
  ]);
  await expect(getComputedStyle(legend).fontSize).toBe('13px');
  await expect(getComputedStyle(legend).textTransform).toBe('uppercase');
  const rows = [...group.querySelectorAll('label')];
  const first = rows[0] ?? group;
  await expect(gapBetween(legend, first)).toBe(0);
  await expect(getComputedStyle(first).fontSize).toBe('16px');
  await expect(getComputedStyle(first).textTransform).toBe('none');
  await expect(first.getBoundingClientRect().left).toBe(group.getBoundingClientRect().left);
  for (const [index, row] of rows.slice(1).entries())
    await expect(gapBetween(rows[index] ?? row, row)).toBe(0);
};

export const messageLook = async (canvas: HTMLElement) => {
  const group = groupOf(canvas);
  const [message, help] = [part(group, 'message'), part(group, 'help')];
  if (message === null || help === null) throw new Error('no message or no help text');
  await expect(group).toHaveAccessibleDescription(
    `${message.textContent?.trim() ?? ''} ${help.textContent ?? ''}`,
  );
  await expect(gapBetween([...group.querySelectorAll('label')].at(-1) ?? group, message)).toBe(0);
  await expect(gapBetween(message, help)).toBe(5);
  await expect(getComputedStyle(message).color).toBe(tokenRgb('--ui-color-text'));
  await expect(getComputedStyle(help).color).toBe(tokenRgb('--ui-color-muted'));
  await expect(getComputedStyle(firstOf(message, 'svg')).color).toBe(
    tokenRgb('--ui-color-agent-error'),
  );
  await expect(getComputedStyle(firstOf(message, '[data-part="word"]')).fontWeight).toBe('500');
};

export const disabledLook = async (canvas: HTMLElement) => {
  const group = groupOf(canvas);
  for (const input of inputsOf(canvas)) await expect(input).toBeDisabled();
  for (const faded of [firstOf(group, 'legend'), ...group.querySelectorAll('label')])
    await expect(getComputedStyle(faded).opacity).toBe('0.4');
  await expect(getComputedStyle(firstOf(group, '[data-part="help"]')).opacity).toBe('1');
};
