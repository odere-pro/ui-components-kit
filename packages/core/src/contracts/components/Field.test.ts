import { describe, expect, it } from 'vitest';
import { field, fieldProblems } from '../index.ts';
import { checkFixtures, checkVocabulary } from '../../test/contract-checks.ts';

describe('Field: a label, a native control and the text under it', () => {
  it('has no problem for each fixture', () => {
    for (const fixture of Object.values(field.fixtures)) expect(fieldProblems(fixture)).toEqual([]);
  });

  it('refuses an empty name and an empty label, and reads an empty optional text as no text', () => {
    expect(
      fieldProblems({ label: ' ', name: '', help: ' ', message: '', invalidLabel: '' }),
    ).toEqual(['label: the text is empty', 'name: the text is empty']);
  });

  it('refuses a limit for a type that has none', () => {
    const base = { label: 'Agents', name: 'agents' };
    expect(fieldProblems({ ...base, min: '1', step: '2' })).toEqual([
      'min: the type "text" has no min',
      'step: the type "text" has no step',
    ]);
    expect(fieldProblems({ ...base, type: 'email', max: '', min: ' ' })).toEqual([]);
  });

  it.each([
    ['number', '-1.5', '1,5', '38'],
    ['date', '2026-02-28', '28/02/2026', '2026-12-24'],
    ['time', '23:59:30', '9:30', '09:30'],
    ['datetime-local', '2026-02-28T23:59', '2026-02-28 23:59', '2026-12-24T09:30'],
  ] as const)('refuses a %s that the browser would drop', (type, good, bad, example) => {
    const base = { label: 'Limit', name: 'limit', type };
    expect(fieldProblems({ ...base, value: good, min: good, max: good, step: 'any' })).toEqual([]);
    for (const key of ['value', 'min', 'max'])
      expect(fieldProblems({ ...base, [key]: bad })).toEqual([
        `${key}: "${bad}" is not a ${type}, such as "${example}"`,
      ]);
  });

  it('refuses a step of 0 or less, and a min above the max', () => {
    const base = { label: 'Limit', name: 'limit', type: 'number' } as const;
    for (const step of ['0', '-1', 'two', 'Infinity'])
      expect(fieldProblems({ ...base, step })).toEqual([
        `step: "${step}" is not a number above 0 or "any"`,
      ]);
    expect(fieldProblems({ ...base, min: '10', max: '9' })).toEqual([
      'min: "10" is more than the max "9"',
    ]);
    expect(fieldProblems({ ...base, type: 'date', min: '2026-12-24', max: '2026-12-01' })).toEqual([
      'min: "2026-12-24" is more than the max "2026-12-01"',
    ]);
    expect(fieldProblems({ ...base, type: 'time', min: '22:00', max: '06:00' })).toEqual([]);
  });

  it('has no options, because the Select has them', () => {
    expect('options' in field.props).toBe(false);
  });

  checkFixtures([field]);
  checkVocabulary([field]);
});
