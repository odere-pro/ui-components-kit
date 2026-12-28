import { describe, expect, it } from 'vitest';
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

it('gives the id and the word of a message that a script can fill, and does not describe the control with it', () => {
  const parts = formControlParts('select', { help: 'Your store', invalidLabel: 'Invalid.' }, 'r1');
  expect(parts.message).toBeUndefined();
  expect(parts.emptyMessage).toEqual({ id: 'ui-select-message-r1', word: 'Invalid.' });
  expect(parts.describedBy).toBe('ui-select-help-r1');
});

describe('K-4 the line that says who filled the control', () => {
  it('reads the message, then who filled it, then the help text', () => {
    const parts = formControlParts(
      'field',
      { help: 'Help', message: 'No value', filledLabel: 'Filled by agent-2' },
      'a',
    );
    expect(parts.describedBy).toBe('ui-field-message-a ui-field-filled-a ui-field-help-a');
    expect(parts.filled).toEqual({ id: 'ui-field-filled-a', text: 'Filled by agent-2' });
  });

  it('keeps a hidden place for an empty line, and does not read it', () => {
    const parts = formControlParts('field', { help: 'Help', filledLabel: ' ' }, 'a');
    expect(parts.filled).toEqual({ id: 'ui-field-filled-a', text: '' });
    expect(parts.describedBy).toBe('ui-field-help-a');
  });

  it('has no line with no filledLabel', () => {
    expect(formControlParts('field', {}, 'a')).toEqual({
      labelId: 'ui-field-label-a',
      controlId: 'ui-field-control-a',
    });
  });
});
