import { expect, test } from 'vitest';
import { readGroups, readTerms, toRecords } from './vocabulary.ts';

test('L-5 turns the rows into records by the head row', () => {
  expect(toRecords([['id', 'tags'], ['1', 'x y'], ['2']])).toEqual([
    { id: '1', tags: 'x y' },
    { id: '2', tags: '' },
  ]);
  expect(toRecords([])).toEqual([]);
  expect(toRecords([['id']])).toEqual([]);
  expect(readTerms('term,group\nseal,colour')).toEqual([{ term: 'seal', group: 'colour' }]);
  expect(readGroups('group,holds\ncolour,x')).toEqual([{ group: 'colour', holds: 'x' }]);
});
