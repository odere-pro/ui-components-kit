export const BAR = { top: 78, clear: 16 } as const;
export const BULLET = { span: 100, height: 34, bar: 8, target: 21, least: 1 } as const;

const HEADROOM = 1.25;

export type BarLayout = { heights: number[]; target?: number; lift: number };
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

export const withUnit = (value: number, unit?: string): string =>
  unit === undefined ? general(value) : `${general(value)} ${unit}`;

export function barLayout(values: number[], marked: number, target?: number): BarLayout {
  const top = Math.max(...values, target ?? 0);
  const percent = (value: number): number => (top > 0 ? Math.round((value / top) * BAR.top) : 0);
  const heights = values.map(percent);
  if (target === undefined) return { heights, lift: 0 };
  const line = percent(target);
  const above = line - (heights[marked] ?? 0);
  return { heights, target: line, lift: above > 0 && above < BAR.clear ? above : 0 };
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
