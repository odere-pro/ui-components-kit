import { describe, expect, it } from 'vitest';
import { barList, barListProblems, components } from '../index.ts';
import { checkFixtures, checkVocabulary } from '../../test/contract-checks.ts';

const row = { label: 'Malmö', value: 820, text: '820' };
const given = (props: object) => barListProblems({ title: 'Orders', rows: [row], ...props });

describe('K-9 BarList: named rows with a bar', () => {
  it('has the props and the fixtures of the spec', () => {
    expect(Object.keys(barList.props)).toEqual([
      'title',
      'titleHidden',
      'rows',
      'max',
      'marked',
      'markedLabel',
      'total',
      'compact',
    ]);
    expect(Object.keys(barList.fixtures)).toEqual([
      'default',
      'titleHidden',
      'limits',
      'marked',
      'total',
      'compact',
      'edges',
      'long',
    ]);
    expect(components).toContain(barList);
  });

  it('has no problem for each fixture, and none for an empty list', () => {
    for (const fixture of Object.values(barList.fixtures))
      expect(barListProblems(fixture)).toEqual([]);
    expect(given({ rows: [] })).toEqual([]);
  });

  it('refuses an empty title, label or text', () => {
    expect(given({ title: ' ' })).toEqual(['title: the text is empty']);
    expect(given({ rows: [{ ...row, label: '' }] })).toEqual(['rows[0].label: the text is empty']);
    expect(given({ rows: [{ ...row, text: '' }] })).toEqual(['rows[0].text: the text is empty']);
    expect(given({ total: { label: '', text: '3' } })).toEqual(['total.label: the text is empty']);
  });

  it('refuses a number that is not finite', () => {
    const infinite = 'Infinity is not a finite number';
    expect(given({ rows: [{ ...row, value: Infinity }] })).toEqual([`rows[0].value: ${infinite}`]);
    expect(given({ rows: [{ ...row, limit: Infinity }] })).toEqual([`rows[0].limit: ${infinite}`]);
    expect(given({ max: Infinity })).toEqual([`max: ${infinite}`]);
  });

  it('takes a value below 0', () => {
    expect(given({ rows: [{ ...row, value: -40 }] })).toEqual([]);
  });

  it('refuses a limit or a max of 0 or less', () => {
    for (const least of [0, -1]) {
      expect(given({ rows: [{ ...row, limit: least }] })).toEqual([
        'rows[0].limit: the value of a full bar is more than 0',
      ]);
      expect(given({ max: least })).toEqual(['max: the value of a full bar is more than 0']);
    }
  });

  it('refuses max and marked in the form with limits', () => {
    const rows = [row, { ...row, limit: 1000 }];
    expect(given({ rows, max: 10 })).toEqual(['max: a row has a limit, so max has no use']);
    expect(given({ rows, marked: 0 })).toEqual(['marked: a list with limits marks no row']);
  });

  it('refuses a marked that is not a row', () => {
    for (const marked of [-1, 0.5, 1])
      expect(given({ marked })).toEqual([`marked: no row has the index ${marked}`]);
    expect(given({ marked: 0, markedLabel: 'Your store' })).toEqual([]);
  });

  it('needs a text for a screen reader with a marked row, and only then', () => {
    expect(given({ marked: 0 })).toEqual([
      'marked: a marked row needs a markedLabel, because a screen reader does not see the seal',
    ]);
    expect(given({ markedLabel: 'Your store' })).toEqual(['markedLabel: no row is marked']);
  });

  it('refuses a tone with no note', () => {
    expect(given({ rows: [{ ...row, tone: 'fail' }] })).toEqual([
      'rows[0].tone: a tone needs a note',
    ]);
    expect(given({ rows: [{ ...row, tone: 'fail', note: 'Low' }] })).toEqual([]);
  });

  it('takes a value above its limit with no note', () => {
    expect(given({ rows: [{ ...row, limit: 100 }] })).toEqual([]);
  });

  checkFixtures([barList]);
  checkVocabulary([barList]);
});
