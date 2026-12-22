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
      'title: the text is empty',
      'target: the value is negative',
      'steps[0].label: the text is empty',
      'steps[0].value: the value is negative',
    ]);
    expect(barChartProblems({ ...bar, measured: -0.5 })).toEqual([
      'measured: the value is negative',
    ]);
  });

  it('K-9 has a fixture marked: any one step, with no target, no measured value and no unit', () => {
    const { marked, steps, texts } = barChart.fixtures.marked;
    expect(steps[marked]).toEqual({ label: 'Fri', value: 64 });
    expect(steps.length - 1).toBeGreaterThan(marked);
    expect(texts).toEqual({ budget: 'Runs of the day', marked: 'peak' });
    expect(Object.keys(barChart.fixtures.marked)).toEqual(['title', 'steps', 'marked', 'texts']);
  });

  it('K-9 refuses a chart with no marked bar, 2 marked bars or a bad index', () => {
    const { measured, ...rest } = bar;
    expect(measured).toBe(1.6);
    expect(barChartProblems(rest)).toEqual(['marked: the chart has no marked bar']);
    expect(barChartProblems({ ...bar, marked: 0 })).toEqual([
      'marked: the measured bar is the marked bar',
    ]);
    for (const marked of [-1, 0.5, 2])
      expect(barChartProblems({ ...rest, marked })).toEqual([
        `marked: no step has the index ${marked}`,
      ]);
  });

  it('K-9 refuses a form without its texts', () => {
    const texts = { budget: 'Budget of each step' };
    expect(barChartProblems({ ...bar, texts })).toEqual([
      'texts.measured: the text is empty',
      'texts.target: the text is empty',
      'texts.measuredKey: the text is empty',
    ]);
    expect(
      barChartProblems({ ...barChart.fixtures.marked, texts: { budget: 'Runs', marked: ' ' } }),
    ).toEqual(['texts.marked: the text is empty']);
    expect(barChartProblems({ ...barChart.fixtures.marked, texts: { budget: ' ' } })).toEqual([
      'texts.budget: the text is empty',
    ]);
  });

  it('L-3 refuses a number that is not finite', () => {
    const steps = [{ label: 'Fetch', value: Number.NaN }];
    expect(barChartProblems({ ...bar, target: Number.POSITIVE_INFINITY, steps })).toEqual([
      'target: Infinity is not a finite number',
      'steps[0].value: NaN is not a finite number',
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
      'title: the text is empty',
      'rows[0].label: the text is empty',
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

  it('L-3 refuses a number that is not finite', () => {
    const rows = [
      { label: 'Weight', value: Number.NaN, target: Number.POSITIVE_INFINITY, unit: 'KB' },
    ];
    expect(bulletChartProblems({ ...bullet, rows })).toEqual([
      'rows[0].value: NaN is not a finite number',
      'rows[0].target: Infinity is not a finite number',
    ]);
  });
});
