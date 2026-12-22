import { describe, expect, it } from 'vitest';
import { barChart, barChartProblems } from './BarChart.ts';
import { bulletChart, bulletChartProblems } from './BulletChart.ts';

const bar = barChart.fixtures.default;
const bullet = bulletChart.fixtures.overTarget;

describe('W22-B4 BarChart problems', () => {
  it('finds no problem in each fixture', () => {
    for (const fixture of Object.values(barChart.fixtures))
      expect(barChartProblems(fixture)).toEqual([]);
  });

  it('refuses no step, a negative value and an empty name', () => {
    expect(barChartProblems({ ...bar, steps: [] })).toEqual(['steps: the chart has no step']);
    expect(
      barChartProblems({ ...bar, title: ' ', target: -1, steps: [{ label: '', value: -2 }] }),
    ).toEqual([
      'title: the title is empty',
      'target: the value is negative',
      'steps[0].label: the label is empty',
      'steps[0].value: the value is negative',
    ]);
    expect(barChartProblems({ ...bar, measured: -0.5 })).toEqual([
      'measured: the value is negative',
    ]);
  });
});

describe('W22-B5 BulletChart problems and the marked row', () => {
  it('has a fixture marked: the second row, with the text Watch', () => {
    expect(bulletChart.fixtures.marked).toMatchObject({ marked: 1, texts: { marked: 'Watch' } });
  });

  it('finds no problem in each fixture', () => {
    for (const fixture of Object.values(bulletChart.fixtures))
      expect(bulletChartProblems(fixture)).toEqual([]);
  });

  it('refuses no row, a negative value, an empty name and a bad marked row', () => {
    expect(bulletChartProblems({ ...bullet, rows: [] })).toEqual(['rows: the chart has no row']);
    expect(
      bulletChartProblems({
        ...bullet,
        title: '',
        rows: [{ label: ' ', value: -1, target: -2, unit: 'KB' }],
      }),
    ).toEqual([
      'title: the title is empty',
      'rows[0].label: the label is empty',
      'rows[0].value: the value is negative',
      'rows[0].target: the value is negative',
    ]);
    expect(
      bulletChartProblems({ ...bullet, marked: 2, texts: { ...bullet.texts, marked: 'W' } }),
    ).toEqual(['marked: no row has the index 2']);
    expect(
      bulletChartProblems({ ...bullet, marked: 0.5, texts: { ...bullet.texts, marked: 'W' } }),
    ).toEqual(['marked: no row has the index 0.5']);
    expect(bulletChartProblems({ ...bullet, marked: 0 })).toEqual([
      'texts.marked: the marked row needs its text',
    ]);
  });
});
