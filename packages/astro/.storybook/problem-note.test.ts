import { describe, expect, it } from 'vitest';
import { noteOf } from './problem-note.ts';

describe('noteOf', () => {
  it('reads the part and each problem of its props', () => {
    expect(noteOf('Composer: label: the text is empty; sendLabel: the text is empty')).toEqual({
      part: 'Composer',
      problems: ['label: the text is empty', 'sendLabel: the text is empty'],
    });
    expect(noteOf('TaskCard: texts.age: the text is empty')?.part).toBe('TaskCard');
    expect(noteOf('Menu: items[0].label: the text is empty')?.part).toBe('Menu');
  });

  it('leaves each other error in the red box of the framework', () => {
    expect(noteOf('Cannot read properties of null')).toBeUndefined();
    expect(noteOf('TypeError: a: b is not a function')).toBeUndefined();
    expect(noteOf('')).toBeUndefined();
  });
});
