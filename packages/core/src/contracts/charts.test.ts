import { describe, expect, it } from 'vitest';
import { barChart } from './components/BarChart.ts';
import { bulletChart } from './components/BulletChart.ts';
import { legend } from './components/Legend.ts';
import { statTiles } from './components/StatTiles.ts';
import { components } from './index.ts';
import { checkFixtures, checkVocabulary } from '../test/contract-checks.ts';

const charts = [barChart, bulletChart, legend, statTiles] as const;
const chartNames = ['BarChart', 'BulletChart', 'Legend', 'StatTiles'];

describe('C-2b contracts of the 4 charts', () => {
  it('has one contract for each of the 4 names', () => {
    expect(charts.map((c) => c.name).sort()).toEqual([...chartNames].sort());
    expect(charts.every((c) => c.group === 'component')).toBe(true);
  });

  it('puts the 4 contracts in the list of components', () => {
    for (const chart of charts) expect(components).toContain(chart);
  });

  describe('fixtures', () => {
    checkFixtures(charts);
  });

  describe('vocabulary', () => {
    checkVocabulary(charts);
  });
});
