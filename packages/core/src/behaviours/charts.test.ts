import { describe, expect, it } from 'vitest';
import { barLayout, bulletLayout, general, withUnit } from './charts.ts';

describe('C-1 charts', () => {
  it('formats a number with 6 significant digits at most', () => {
    expect(general(0.1 + 0.2)).toBe('0.3');
    expect(general(12.3456789)).toBe('12.3457');
  });

  it('K-9 gives each bar a whole percent of the plot, with the largest value at 78', () => {
    const layout = barLayout([42, 38, 51, 47, 64, 22, 18], 4);
    expect(layout).toEqual({ heights: [51, 46, 62, 57, 78, 27, 22], lift: 0 });
  });

  it('K-9 puts the target on the scale of the bars', () => {
    expect(barLayout([0.4, 1.1, 1.6], 2, 2)).toEqual({
      heights: [16, 43, 62],
      target: 78,
      lift: 0,
    });
    expect(barLayout([1.2, 2.3, 3.8], 2, 3)).toEqual({
      heights: [25, 47, 78],
      target: 62,
      lift: 0,
    });
  });

  it('K-9 lifts the number over a target that is just above the marked bar', () => {
    expect(barLayout([42, 64], 1, 66).lift).toBe(2);
    expect(barLayout([81, 100], 0, 100).lift).toBe(15);
    expect(barLayout([80, 100], 0, 100).lift).toBe(0);
    expect(barLayout([42, 64], 1, 64).lift).toBe(0);
  });

  it('CF-2 gives a chart of zeros a height of 0 for each bar and the target', () => {
    expect(barLayout([0, 0], 1, 0)).toEqual({ heights: [0, 0], target: 0, lift: 0 });
  });

  it('W22-B2 gives each bullet row its own scale, a bar and a target', () => {
    const layout = bulletLayout([
      { value: 340, target: 500 },
      { value: 48, target: 40 },
    ]);
    expect(layout.span).toBe(100);
    expect(layout.height).toBe(34);
    expect(layout.bar).toEqual({ y: 13, height: 8 });
    expect(layout.target).toEqual({ y1: 6.5, y2: 27.5 });
    expect(layout.rows[0]).toEqual({ end: 625, barWidth: 54.4, targetX: 80 });
    expect(layout.rows[1]).toEqual({ end: 60, barWidth: 80, targetX: 66.67 });
  });

  it('W22-B2 keeps a bullet bar of 0 at 1 unit, and a scale of 1 for an empty row', () => {
    expect(bulletLayout([{ value: 0, target: 4 }]).rows[0]?.barWidth).toBe(1);
    expect(bulletLayout([{ value: 0, target: 0 }]).rows[0]).toEqual({
      end: 1,
      barWidth: 1,
      targetX: 0,
    });
    expect(bulletLayout([]).rows).toEqual([]);
  });

  it('W22-B3 writes a number with its unit in the general format', () => {
    expect(withUnit(0.3 * 6, 's')).toBe('1.8 s');
    expect(withUnit(340, 'KB')).toBe('340 KB');
    expect(withUnit(64)).toBe('64');
  });
});
