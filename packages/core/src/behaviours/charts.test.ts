import { describe, expect, it } from 'vitest';
import {
  bulletLayout,
  firstNumber,
  general,
  parseGoal,
  percent,
  roundHalfEven,
  stackLayout,
} from './charts.ts';

describe('C-1 charts', () => {
  it('sums the segments and places the target and the measured value', () => {
    const layout = stackLayout([1, 3], 4, 3.5);
    expect(general(layout.total)).toBe('4');
    expect(layout.target).toBe(4);
    expect(layout.measured).toBe(3.5);
    expect(layout.segments.map((s) => s.x)).toEqual(['280.0', '373.2']);
    expect(layout.segments[1]?.w).toBe('277.5');
    expect(layout.targetX).toBe('652.7');
    expect(layout.totalX).toBe('660.7');
    expect(layout.measuredW).toBe('326.1');
    expect(layout.measuredTextX).toBe('612.1');
  });

  it('keeps the bars and the measured value inside the chart when they pass the target', () => {
    const layout = stackLayout([2, 2, 2], 4, 7);
    const right = 760 - 70;
    expect(Number(layout.measuredW) + 280).toBeLessThanOrEqual(right);
    const last = layout.segments[2];
    expect(Number(last?.x) + Number(last?.w)).toBeLessThanOrEqual(right);
  });

  it('gives an empty layout for no steps and a zero target', () => {
    const layout = stackLayout([], 0, 0);
    expect(layout.segments).toEqual([]);
    expect(layout.total).toBe(0);
    expect(layout.targetX).toBe('280.0');
    expect(layout.measuredW).toBe('1.0');
  });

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

  it('gives each row a track, a value bar and one target mark', () => {
    const { rows, height } = bulletLayout([
      { value: 120, target: 200 },
      { value: 6, target: 4 },
    ]);
    expect(rows).toHaveLength(2);
    expect(rows[0]).toMatchObject({ y: 8, trackW: '410.0', targetX: '608.0', valueW: '196.8' });
    expect(rows[1]?.y).toBe(42);
    expect(rows[1]?.valueW).toBe('328.0');
    expect(height).toBe(76);
  });

  it('keeps a bar at 1 unit wide or more, also for an empty row', () => {
    expect(bulletLayout([{ value: 0, target: 1 }]).rows[0]?.valueW).toBe('1.0');
    expect(bulletLayout([{ value: 0, target: 0 }]).rows[0]?.trackW).toBe('1.0');
    expect(bulletLayout([])).toEqual({ rows: [], height: 8 });
  });
});
