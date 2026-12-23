import { describe, expect, it } from 'vitest';
import { barChart } from './components/BarChart.ts';
import { bulletChart } from './components/BulletChart.ts';
import { legend } from './components/Legend.ts';
import { lineChart, lineChartProblems } from './components/LineChart.ts';
import { statTiles } from './components/StatTiles.ts';
import { components } from './index.ts';
import { checkFixtures, checkVocabulary } from '../test/contract-checks.ts';

const charts = [barChart, bulletChart, legend, lineChart, statTiles] as const;
const chartNames = ['BarChart', 'BulletChart', 'Legend', 'LineChart', 'StatTiles'];

describe('C-2b contracts of the 5 charts', () => {
  it('has one contract for each of the 5 names', () => {
    expect(charts.map((c) => c.name).sort()).toEqual([...chartNames].sort());
    expect(charts.every((c) => c.group === 'component')).toBe(true);
  });

  it('puts the 5 contracts in the list of components', () => {
    for (const chart of charts) expect(components).toContain(chart);
  });

  describe('fixtures', () => {
    checkFixtures(charts);
  });

  describe('vocabulary', () => {
    checkVocabulary(charts);
  });
});

describe('K-9 the LineChart refuses data that it cannot draw', () => {
  const base = lineChart.fixtures.default;
  const withValue = (value: unknown) => ({
    ...base,
    points: [{ label: 'Monday', value: value as number }, ...base.points],
  });

  it('takes each fixture and a value under 0', () => {
    for (const fixture of Object.values(lineChart.fixtures))
      expect(lineChartProblems(fixture)).toEqual([]);
    expect(lineChartProblems(withValue(-4))).toEqual([]);
  });

  it('refuses an empty list and 1 point', () => {
    for (const points of [[], base.points.slice(0, 1)])
      expect(lineChartProblems({ ...base, points })).toEqual([
        'points: the line needs 2 points or more',
      ]);
  });

  it.each([undefined, null, Number.NaN, Number.POSITIVE_INFINITY, '12'])(
    'refuses the value %s, so a missing value never looks like 0',
    (value) => {
      expect(lineChartProblems(withValue(value))).toEqual([
        `points[0].value: ${String(value)} is not a finite number`,
      ]);
    },
  );

  it('refuses each empty text', () => {
    const texts = { current: '', time: ' ', value: '' };
    const points = [{ label: '', value: 1 }, ...base.points];
    expect(lineChartProblems({ title: '', unit: ' ', points, texts })).toEqual([
      'title: the text is empty',
      'unit: the text is empty',
      'points[0].label: the text is empty',
      'texts.current: the text is empty',
      'texts.time: the text is empty',
      'texts.value: the text is empty',
    ]);
  });
});
