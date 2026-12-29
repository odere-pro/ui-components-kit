import { buttonSending } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent } from 'storybook/test';
import { firstOf, ruleOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { box, seal } from './button-look.ts';

type Play = { canvasElement: HTMLElement };

const words = (root: HTMLElement) =>
  [...box(root).querySelectorAll<HTMLElement>('[data-part="label"] > span')].map(
    (part) => getComputedStyle(part).visibility,
  );

const inForm = (root: HTMLElement) => {
  const form = document.createElement('form');
  form.id = 'order-form';
  box(root).setAttribute('form', form.id);
  root.append(form);
  const sent: Event[] = [];
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    sent.push(event);
  });
  const remove = () => {
    box(root).removeAttribute('form');
    form.remove();
    box(root).blur();
  };
  return { sent, remove };
};

export const submits = async (play: Play) => {
  await seal(play);
  const root = box(play.canvasElement);
  const form = document.createElement('form');
  form.id = 'name-form';
  form.innerHTML = '<label>Name <input name="name" required></label>';
  play.canvasElement.append(form);
  root.setAttribute('form', form.id);
  const sent: (HTMLElement | null)[] = [];
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    sent.push(event.submitter);
  });
  const field = firstOf<HTMLInputElement>(form, 'input');
  await userEvent.click(root);
  await expect(sent).toEqual([]);
  await userEvent.type(field, 'Maria');
  await userEvent.click(root);
  await expect(sent).toEqual([root]);
  await expect(root.matches(':default')).toBe(true);
  await userEvent.type(field, '{Enter}');
  await expect(sent).toHaveLength(2);
  root.removeAttribute('form');
  form.remove();
  root.blur();
};

export const readyToSend = async (play: Play) => {
  const root = box(play.canvasElement);
  await seal(play);
  await expect(root).toHaveAccessibleName('Save the order');
  await expect(words(play.canvasElement)).toEqual(['visible', 'hidden']);
  await document.fonts.ready;
  const width = root.getBoundingClientRect().width;
  const { sent, remove } = inForm(play.canvasElement);
  await userEvent.click(root);
  await expect(sent).toHaveLength(1);
  buttonSending.setSending(root, true);
  await expect(root).toHaveAccessibleName('Saving the order');
  await expect(words(play.canvasElement)).toEqual(['hidden', 'visible']);
  await expect(root).toHaveFocus();
  await expect(root.getBoundingClientRect().width).toBe(width);
  await userEvent.keyboard('{Enter}');
  await expect(sent).toHaveLength(1);
  buttonSending.setSending(root, false);
  await expect(root).toHaveAccessibleName('Save the order');
  await userEvent.keyboard('{Enter}');
  await expect(sent).toHaveLength(2);
  remove();
};

export const sending = async (play: Play) => {
  const root = box(play.canvasElement);
  await seal(play);
  await expect(root).toHaveAccessibleName('Saving the order');
  await expect(root).toHaveAttribute('aria-disabled', 'true');
  await expect(getComputedStyle(root).opacity).toBe('1');
  await expect(getComputedStyle(root).cursor).toBe('default');
  for (const state of [':hover', ':active']) {
    const rule = ruleOf(`.ui-button[data-sending][data-seal]${state}:not(:disabled)`);
    await expect(rule.filter).toBe('none');
  }
  const { sent, remove } = inForm(play.canvasElement);
  buttonSending.setSending(root, true);
  await userEvent.click(root);
  await expect(root).toHaveFocus();
  await expect(sent).toEqual([]);
  remove();
};
