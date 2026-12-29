import { describe, expect, it } from 'vitest';
import { barListRows } from './bar-list-rows.ts';

const values = (...all: number[]) => all.map((value) => ({ value }));
const fills = (rows: { value: number; limit?: number }[], max?: number) =>
  barListRows(rows, max).map((bar) => bar?.fill);

describe('K-9 barListRows: the width of each bar', () => {
  it('gives 100% to the largest value, 0% to 0 and no bar to a value below 0', () => {
    expect(fills(values(410, 820, 0, -40))).toEqual(['50%', '100%', '0%', undefined]);
  });

  it('gives 0% to each row when each value is 0, and an empty list to no row', () => {
    expect(fills(values(0, 0))).toEqual(['0%', '0%']);
    expect(fills([])).toEqual([]);
    expect(fills(values(-1, -2))).toEqual([undefined, undefined]);
  });

  it('measures against max, and a value above max fills the bar', () => {
    expect(fills(values(50, 300), 200)).toEqual(['25%', '100%']);
  });

  it('measures each row against its own limit, and never goes past the end', () => {
    const rows = [
      { value: 820, limit: 1000 },
      { value: 1040, limit: 1000 },
      { value: 5, limit: 10 },
      { value: 0, limit: 10 },
    ];
    expect(fills(rows)).toEqual(['82%', '100%', '50%', '0%']);
  });

  it('has a track in the form with limits, and no bar for a row with no limit', () => {
    const bars = barListRows([{ value: 5, limit: 10 }, { value: 8 }, { value: -1, limit: 10 }]);
    expect(bars).toEqual([{ fill: '50%', hasTrack: true }, undefined, undefined]);
    expect(barListRows(values(5))).toEqual([{ fill: '100%', hasTrack: false }]);
  });

  it('shows a value just under its limit as not full, and a small value as not 0', () => {
    expect(fills([{ value: 999, limit: 1000 }])).toEqual(['99%']);
    expect(fills(values(1, 10000))).toEqual(['1%', '100%']);
  });
});
