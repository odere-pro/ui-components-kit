export const BAR = { width: 34, gap: 21, least: 3, ratio: 1.618 } as const;
export const BULLET = { span: 100, height: 34, bar: 8, target: 21, least: 1 } as const;

const HEADROOM = 1.25;
const NUMBER = /-?\d+(?:\.\d+)?/;

export type Goal = { op: '<=' | '>='; value: number };
export type Bar = { x: number; y: number; width: number; height: number };
export type BarLayout = {
  end: number;
  width: number;
  height: number;
  plot: number;
  axisY: number;
  targetY: number;
  bars: Bar[];
  measured: Bar;
};
export type BulletRow = { end: number; barWidth: number; targetX: number };
export type BulletLayout = {
  span: number;
  height: number;
  bar: { y: number; height: number };
  target: { y1: number; y2: number };
  rows: BulletRow[];
};

const round = (value: number): number => Math.round(value * 100) / 100;

export const scaleEnd = (values: number[]): number => {
  const top = Math.max(0, ...values);
  return top > 0 ? top * HEADROOM : 1;
};

export const general = (value: number): string => String(Number(value.toPrecision(6)));

export const withUnit = (value: number, unit: string): string => `${general(value)} ${unit}`;

export function roundHalfEven(value: number): number {
  const down = Math.floor(value);
  if (value - down !== 0.5) return Math.round(value);
  return down % 2 === 0 ? down : down + 1;
}

export const percent = (value: number): string => `${roundHalfEven(value * 100)}%`;

export function firstNumber(text: string): number | null {
  const found = NUMBER.exec(text);
  return found ? Number(found[0]) : null;
}

export function parseGoal(target: string): Goal {
  const [op = '', value = ''] = target.trim().split(/\s+/);
  if (op !== '<=' && op !== '>=') throw new Error('unknown goal operator');
  const number = Number(value);
  if (value === '' || !Number.isFinite(number)) throw new Error('unknown goal value');
  return { op, value: number };
}

export function barLayout(values: number[], target: number, measured: number): BarLayout {
  const column = BAR.width + BAR.gap;
  const width = (values.length + 1) * column;
  const plot = round(width / BAR.ratio - 1);
  const axisY = plot;
  const end = scaleEnd([...values, target, measured]);
  const bar = (value: number, index: number): Bar => {
    const height = Math.max((value / end) * plot, BAR.least);
    const x = index * column + BAR.gap / 2;
    return {
      x: round(x),
      y: round(axisY - height),
      width: BAR.width,
      height: round(height),
    };
  };
  return {
    end,
    width,
    height: round(axisY + 1),
    plot,
    axisY,
    targetY: round(axisY - (target / end) * plot),
    bars: values.map(bar),
    measured: bar(measured, values.length),
  };
}

export function bulletLayout(rows: { value: number; target: number }[]): BulletLayout {
  return {
    span: BULLET.span,
    height: BULLET.height,
    bar: { y: (BULLET.height - BULLET.bar) / 2, height: BULLET.bar },
    target: { y1: (BULLET.height - BULLET.target) / 2, y2: (BULLET.height + BULLET.target) / 2 },
    rows: rows.map(({ value, target }) => {
      const end = scaleEnd([value, target]);
      return {
        end,
        barWidth: round(Math.max((value / end) * BULLET.span, BULLET.least)),
        targetX: round((target / end) * BULLET.span),
      };
    }),
  };
}
