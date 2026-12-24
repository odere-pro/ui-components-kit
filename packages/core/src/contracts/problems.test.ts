import { describe, expect, it } from 'vitest';
import {
  countProblems,
  elementIdProblems,
  emptyText,
  headingLevelProblems,
  numberProblems,
} from './problems.ts';

describe('W21-8 emptyText names each text prop that is empty', () => {
  it('gives one problem for each listed key that is empty or white space', () => {
    expect(
      emptyText({ label: ' ', done: 'Copied', error: '' }, ['label', 'done', 'error']),
    ).toEqual(['label: the text is empty', 'error: the text is empty']);
  });

  it('gives no problem when each listed text has a character', () => {
    expect(emptyText({ text: 'Part 1' }, ['text'])).toEqual([]);
  });

  it('names a required text that a JavaScript caller leaves out', () => {
    const props = { label: null } as unknown as { label: string; done: string };
    expect(emptyText(props, ['label', 'done'])).toEqual([
      'label: the text is empty',
      'done: the text is empty',
    ]);
  });

  it('puts the path of a nested object before the key', () => {
    expect(emptyText({ undo: ' ' }, ['undo'], 'texts.')).toEqual(['texts.undo: the text is empty']);
  });
});

describe('L-3 numberProblems names each number that a chart cannot draw', () => {
  it.each([Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY])(
    'refuses %s',
    (value) => {
      expect(numberProblems({ value }, ['value'], 'rows[0].')).toEqual([
        `rows[0].value: ${value} is not a finite number`,
      ]);
    },
  );

  it('refuses a negative value, and takes 0 and a fraction', () => {
    expect(numberProblems({ a: -0.5, b: 0, c: 1.5 }, ['a', 'b', 'c'])).toEqual([
      'a: the value is negative',
    ]);
  });
});

describe('L-3 countProblems names each count that is not a whole number of 0 or more', () => {
  it('refuses a negative number, a fraction, NaN and Infinity, and takes 0', () => {
    const counts = { a: -1, b: 0.5, c: Number.NaN, d: Number.POSITIVE_INFINITY, e: 0 };
    expect(countProblems(counts, ['a', 'b', 'c', 'd', 'e'], 'files[1].')).toEqual(
      ['a', 'b', 'c', 'd'].map(
        (key) => `files[1].${key}: the count is not a whole number of 0 or more`,
      ),
    );
  });
});

describe('L-3 elementIdProblems names an id that no link can point at', () => {
  it.each(['', ' ', 'set up', 'a\nb', 'a#b'])('refuses "%s"', (id) => {
    expect(elementIdProblems('id', id)).toEqual([`id: the id "${id}" is not the id of an element`]);
  });

  it('takes an id with no white space and no #', () => {
    expect(elementIdProblems('id', 'set-up')).toEqual([]);
  });
});

describe('DS-1 headingLevelProblems takes the levels 2 to 6 of a title', () => {
  it('takes no level and each level from 2 to 6', () => {
    for (const level of [undefined, 2, 3, 4, 5, 6]) expect(headingLevelProblems(level)).toEqual([]);
  });

  it.each([1, 7, 2.5, 0, Number.NaN])('refuses the level %s', (level) => {
    expect(headingLevelProblems(level)).toEqual([
      `level: a title is an h2 to an h6, not an h${level}`,
    ]);
  });
});
