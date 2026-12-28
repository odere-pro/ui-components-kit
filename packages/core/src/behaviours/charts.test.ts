import { describe, expect, it } from 'vitest';
import {
  barLayout,
  barLift,
  bulletLayout,
  exact,
  general,
  lineLayout,
  lineScale,
  withUnit,
} from './charts.ts';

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

  it('K-9 lifts a number only when the target line is 1 to 15 percent above its bar', () => {
    expect([0, 1, 15, 16].map((above) => barLift(50 + above, 50))).toEqual([0, 1, 15, 0]);
    expect(barLift(40, 50)).toBe(0);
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

const pointsOf = (path: string): number[][] =>
  path
    .slice(1)
    .split('L')
    .map((point) => point.split(' ').map(Number));

describe('K-9 the scale of a line has 2 to 4 guides at round values around each value', () => {
  it.each([
    [
      [12, 34],
      [10, 20, 30, 40],
    ],
    [
      [22, 19, 24, 21, 28, 26, 34],
      [10, 20, 30, 40],
    ],
    [
      [12, 9],
      [9, 10, 11, 12],
    ],
    [
      [-5, 30],
      [-20, 0, 20, 40],
    ],
    [
      [-34, -12],
      [-40, -30, -20, -10],
    ],
    [
      [0.1, 0.3],
      [0.1, 0.2, 0.3],
    ],
    [
      [1000000, 1000003],
      [1000000, 1000001, 1000002, 1000003],
    ],
    [
      [0, 100],
      [0, 50, 100],
    ],
  ])('%j has the guides %j', (values, guides) => {
    expect(lineScale(values).guides).toEqual(guides);
  });

  it('holds each value between its lowest and its highest guide, for 400 ranges', () => {
    for (let i = 1; i <= 400; i += 1) {
      const least = ((i * 37) % 101) - 50 + i / 7;
      const most = least + ((i * 53) % 97) / 3 + 10 ** ((i % 9) - 4);
      const { low, high, guides } = lineScale([least, most]);
      const slack = (high - low) * 1e-6;
      expect(guides.length).toBeGreaterThanOrEqual(2);
      expect(guides.length).toBeLessThanOrEqual(4);
      expect(low - slack).toBeLessThanOrEqual(least);
      expect(high + slack).toBeGreaterThanOrEqual(most);
    }
  });
});

describe('K-9 the line goes from point to point and ends at the dot', () => {
  it('puts the points at equal distances, and the last one at the end', () => {
    const { path, dot } = lineLayout([10, 40, 10]);
    expect(pointsOf(path)).toEqual([
      [0, 83],
      [50, 6],
      [100, 83],
    ]);
    expect(dot).toEqual({ x: 100, y: 83 });
  });

  it('puts the number above the dot when the line comes from below, with free space there', () => {
    const { number, dot } = lineLayout([10, 20, 40]);
    expect(number).toEqual({ y: dot.y, below: false });
    expect(dot.y).toBe(17);
  });

  it('puts the number below the dot when the line comes from above, with free space there', () => {
    const { number, dot } = lineLayout([40, 20, 10]);
    expect(number).toEqual({ y: dot.y, below: true });
    expect(dot.y).toBe(83);
    expect(lineLayout([12, 9]).number.below).toBe(true);
  });

  it('looks only at the line near the dot', () => {
    expect(lineLayout([90, 10, 10, 10, 10, 10, 10, 20, 30]).number.below).toBe(false);
  });

  it('puts the number past each value of the last third, so the line does not cross it', () => {
    for (const values of [
      [20, 20, 20, 20, -10, 30, 20],
      [20, 20, 20, 20, 50, 10, 20],
      [20, 20, 20, 20, 60, 10, 20],
    ]) {
      const { path, number } = lineLayout(values);
      const near = pointsOf(path)
        .slice(4)
        .map(([, y]) => y);
      const side = number.below ? Math.max(...near) : Math.min(...near);
      expect(number.y, String(values)).toBe(side);
    }
  });

  it('draws equal values as a flat line in the middle, also for 0 and for values under 0', () => {
    for (const value of [20, 0, -7.3]) {
      const { path, dot, number, guides } = lineLayout([value, value, value]);
      expect(new Set(pointsOf(path).map(([, y]) => y))).toEqual(new Set([55.5]));
      expect(dot).toEqual({ x: 100, y: 55.5 });
      expect(number).toEqual({ y: 55.5, below: false });
      expect(guides.length).toBeGreaterThanOrEqual(3);
    }
    expect(lineLayout([20, 20]).guides.map(({ text }) => text)).toEqual(['18', '20', '22']);
  });

  it('puts a higher value higher, also under 0', () => {
    const ys = pointsOf(lineLayout([-30, -20, 5]).path).map(([, y]) => y ?? 0);
    expect(ys).toEqual([...ys].sort((one, two) => two - one));
    expect(new Set(ys).size).toBe(3);
  });

  it('gives finite numbers for no point and for 1 point', () => {
    expect(lineLayout([]).path).toBe('');
    expect(lineLayout([]).dot).toEqual({ x: 100, y: 55.5 });
    expect(lineLayout([7]).path).toBe('M100 55.5');
    expect(JSON.stringify([lineLayout([]), lineLayout([7])])).not.toContain('null');
  });

  it('writes a number of 7 digits as it is, with no noise of a float', () => {
    expect(exact(1000002)).toBe('1000002');
    expect(exact(0.1 + 0.2)).toBe('0.3');
  });
});
