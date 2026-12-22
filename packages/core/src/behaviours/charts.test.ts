import { describe, expect, it } from 'vitest';
import {
  barLayout,
  bulletLayout,
  firstNumber,
  general,
  parseGoal,
  percent,
  roundHalfEven,
  withUnit,
} from './charts.ts';

describe('C-1 charts', () => {
  it('reads the percent, the first number of a text and a goal', () => {
    expect(percent(0.9)).toBe('90%');
    expect(percent(firstNumber('0.000 (start)') ?? 1)).toBe('0%');
    expect(firstNumber('about -2.5 units')).toBe(-2.5);
    expect(parseGoal('>= 0.9')).toEqual({ op: '>=', value: 0.9 });
    expect(parseGoal('  <= 3 ')).toEqual({ op: '<=', value: 3 });
    expect(firstNumber('none')).toBeNull();
  });

  it('refuses a goal with an unknown operator or no number', () => {
    expect(() => parseGoal('== 1')).toThrow('unknown goal operator');
    expect(() => parseGoal('')).toThrow('unknown goal operator');
    expect(() => parseGoal('>=')).toThrow('unknown goal value');
    expect(() => parseGoal('>= many')).toThrow('unknown goal value');
    expect(() => parseGoal('secretop 1')).toThrow(/^unknown goal operator$/);
    expect(() => parseGoal('>= secretvalue')).toThrow(/^unknown goal value$/);
  });

  it('rounds a half to the even percent', () => {
    expect(percent(0.125)).toBe('12%');
    expect(percent(0.135)).toBe('14%');
    expect(roundHalfEven(2.5)).toBe(2);
    expect(roundHalfEven(3.5)).toBe(4);
    expect(roundHalfEven(2.4)).toBe(2);
  });

  it('formats a number with 6 significant digits at most', () => {
    expect(general(0.1 + 0.2)).toBe('0.3');
    expect(general(12.3456789)).toBe('12.3457');
  });

  it('W22-B1 gives one bar for each step and the measured bar, on one scale', () => {
    const layout = barLayout([0.4, 1.1], 2, 1.6);
    expect(layout.end).toBe(2.5);
    expect(layout.width).toBe(165);
    expect(layout.plot).toBe(100.98);
    expect(layout.axisY).toBe(100.98);
    expect(layout.height).toBe(101.98);
    expect(layout.width / layout.height).toBeCloseTo(1.618, 3);
    expect(layout.bars.map((bar) => bar.x)).toEqual([10.5, 65.5]);
    expect(layout.bars[0]).toEqual({ x: 10.5, y: 84.82, width: 34, height: 16.16 });
    expect(layout.measured.x).toBe(120.5);
    expect(layout.measured.height).toBe(64.63);
    expect(layout.targetY).toBe(20.2);
  });

  it('W22-B1 keeps a bar of 0 at the least height, and a scale of 1 when each value is 0', () => {
    const layout = barLayout([0], 0, 0);
    expect(layout.end).toBe(1);
    expect(layout.bars[0]?.height).toBe(3);
    expect(layout.measured.height).toBe(3);
    expect(layout.targetY).toBe(layout.axisY);
  });

  it('W22-B1 keeps each bar and the target under the top of the plot', () => {
    const layout = barLayout([2, 9, 4], 7, 3);
    for (const bar of [...layout.bars, layout.measured]) {
      expect(bar.y).toBeGreaterThanOrEqual(layout.axisY - layout.plot);
    }
    expect(layout.targetY).toBeGreaterThan(layout.axisY - layout.plot);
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
  });
});
