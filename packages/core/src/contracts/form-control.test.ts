import { expect, it } from 'vitest';
import { formControlParts } from './index.ts';

it('gives only the parts that the control has, and no word when there is none', () => {
  expect(Object.keys(formControlParts('select', {}))).toEqual(['labelId', 'controlId']);
  expect(formControlParts('select', { message: 'Choose 1.' }, 'r1').message).toEqual({
    id: 'ui-select-message-r1',
    text: 'Choose 1.',
  });
});

it('K-4 describes the control with the message first, then with the help text', () => {
  const props = { help: 'Your store', message: 'Choose 1.', invalidLabel: 'Invalid.' };
  const parts = formControlParts('select', props, 'r1');
  expect(parts.message).toEqual({
    id: 'ui-select-message-r1',
    text: 'Choose 1.',
    word: 'Invalid.',
  });
  expect(parts.describedBy).toBe('ui-select-message-r1 ui-select-help-r1');
});
