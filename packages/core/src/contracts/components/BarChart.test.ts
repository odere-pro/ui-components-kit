import { describe, expect, it } from 'vitest';
import { barChart, barChartData } from './BarChart.ts';

const { default: budget, marked: runs } = barChart.fixtures;

const chartOf = (...values: number[]) => ({
  title: 'Orders',
  steps: values.map((value, i) => ({ label: `Step ${i + 1}`, value })),
  texts: { budget: 'Orders of the day' },
});

const oneTo = (count: number): number[] => Array.from({ length: count }, (_, i) => i + 1);

const numbersOf = (props: Parameters<typeof barChartData>[0]) =>
  barChartData(props).columns.map((column) => column.number);

describe('K-9 BarChart numbers', () => {
  it('Q-14 gives each bar its number, and only the marked bar the unit and the word', () => {
    expect(numbersOf({ ...runs, unit: 'runs' })).toEqual([
      '42',
      '38',
      '51',
      '47',
      '64 runs peak',
      '22',
      '18',
    ]);
    expect(numbersOf(budget)).toEqual(['0.4', '1.1', '1.6 s']);
    expect(numbersOf(chartOf(0.1 + 0.2, 5))).toEqual(['0.3', '5']);
  });

  it('K-9 gives the hidden table each value with its unit, and the word to the marked bar', () => {
    const cells = barChartData({ ...runs, unit: 'runs' }).columns.map((column) => column.cell);
    expect(cells[0]).toBe('42 runs');
    expect(cells[4]).toBe('64 runs peak');
    expect(barChartData(runs).columns[4]?.cell).toBe('64 peak');
  });

  it('Q-17 gives 12 bars a number each, and more than 12 bars only the marked one', () => {
    expect(numbersOf(chartOf(...oneTo(12)))).toEqual(oneTo(12).map(String));
    const many = numbersOf(chartOf(...oneTo(13)));
    expect(many).toEqual([...Array.from({ length: 12 }, () => undefined), '13']);
    const measured = {
      ...chartOf(...oneTo(12)),
      measured: 7,
      texts: { budget: 'Budget', measured: 'Measured step' },
    };
    expect(numbersOf(measured).filter((number) => number !== undefined)).toEqual(['7']);
    expect(barChartData(chartOf(...oneTo(13))).columns[0]?.cell).toBe('1');
  });
});

describe('K-9 BarChart target', () => {
  it('Q-15 ends the label of the key target with the target and its unit', () => {
    expect(barChartData(budget).goal).toEqual({
      line: 78,
      header: 'Target',
      cell: '2 s',
      keys: [
        { key: 'context', label: 'Budget of each step' },
        { key: 'measured', label: 'Measured' },
        { key: 'target', label: 'Target 2 s' },
      ],
    });
    const { unit, ...plain } = budget;
    expect(unit).toBe('s');
    expect(barChartData(plain).goal?.keys.at(-1)).toEqual({ key: 'target', label: 'Target 2' });
  });

  it('K-9 has no goal with no target, and no key measured with no word for it', () => {
    expect(barChartData(runs).goal).toBeUndefined();
    const texts = { budget: 'Budget', measured: 'Measured step', target: 'Limit' };
    expect(barChartData({ ...budget, texts }).goal?.keys.map(({ key }) => key)).toEqual([
      'context',
      'target',
    ]);
  });

  it('K-9 lifts the number of each bar that the target is 1 to 15 percent above', () => {
    const props = { ...chartOf(81, 80, 100), target: 100, texts: { budget: 'B', target: 'Limit' } };
    expect(barChartData(props).columns.map((column) => column.lift)).toEqual([15, 0, 0]);
  });
});

describe('K-9 BarChart geometry', () => {
  it('puts the measured bar last, as the marked bar, with the largest value at 78 percent', () => {
    const { columns } = barChartData(budget);
    expect(columns.map(({ label, height, isMarked }) => [label, height, isMarked])).toEqual([
      ['Fetch', 16, false],
      ['Render', 43, false],
      ['Render, measured', 62, true],
    ]);
  });
});
