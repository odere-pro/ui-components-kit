export const BAR = { top: 78, clear: 16, numbers: 12 } as const;
export const BULLET = { span: 100, height: 34, bar: 8, target: 21, least: 1 } as const;

export const LINE = { gaps: 3, clear: 17, edge: 6, near: 1 / 3 } as const;

const HEADROOM = 1.25;

export type BarLayout = { heights: number[]; target?: number; lift: number };
export type LineLayout = {
  path: string;
  guides: { y: number; text: string }[];
  dot: { x: number; y: number };
  number: { y: number; below: boolean };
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

export const withUnit = (value: number, unit?: string): string =>
  unit === undefined ? general(value) : `${general(value)} ${unit}`;

export const barLift = (line: number, height: number): number => {
  const above = line - height;
  return above > 0 && above < BAR.clear ? above : 0;
};

export function barLayout(values: number[], marked: number, target?: number): BarLayout {
  const top = Math.max(...values, target ?? 0);
  const percent = (value: number): number => (top > 0 ? Math.round((value / top) * BAR.top) : 0);
  const heights = values.map(percent);
  if (target === undefined) return { heights, lift: 0 };
  const line = percent(target);
  return { heights, target: line, lift: barLift(line, heights[marked] ?? 0) };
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

export const exact = (value: number): string => String(Number(value.toPrecision(15)));

const NOISE = 1e-9;

const roundStep = (least: number): number => {
  const power = 10 ** Math.floor(Math.log10(least));
  const share = [1, 2, 5].find((step) => least / power <= step + NOISE) ?? 10;
  return share * power;
};

type Scale = { low: number; high: number; guides: number[] };

const guidesFrom = (step: number, first: number, last: number): number[] =>
  Array.from({ length: last - first + 1 }, (_, i) => Number(((first + i) * step).toPrecision(15)));

export function lineScale(values: readonly number[]): Scale {
  const [least, most] = [Math.min(...values), Math.max(...values)];
  if (!(least < most)) {
    const value = values[0] ?? 0;
    const step = value === 0 ? 1 : roundStep(Math.abs(value) / 10);
    const [low, high] = [value - 1.5 * step, value + 1.5 * step];
    return { low, high, guides: guidesFrom(step, Math.ceil(low / step), Math.floor(high / step)) };
  }
  let step = roundStep((most - least) / LINE.gaps);
  const ends = () => [Math.floor(least / step + NOISE), Math.ceil(most / step - NOISE)] as const;
  while (ends()[1] - ends()[0] > LINE.gaps) step = roundStep(step * 1.5);
  const guides = guidesFrom(step, ...ends());
  return { low: guides[0] ?? least, high: guides.at(-1) ?? most, guides };
}

type Place = { value: number; below: boolean };

const placeOfNumber = (values: readonly number[]): Place => {
  const last = values.at(-1) ?? 0;
  const start = (values.length - 1) * (1 - LINE.near);
  const before = values[Math.floor(start)] ?? last;
  const after = values[Math.ceil(start)] ?? last;
  const near = [before + (after - before) * (start % 1), ...values.slice(Math.ceil(start))];
  const [least, most] = [Math.min(...near), Math.max(...near)];
  const below = most - last > last - least;
  return { value: below ? least : most, below };
};

export function lineLayout(values: readonly number[]): LineLayout {
  const { low, high, guides } = lineScale(values);
  const { value: beside, below } = placeOfNumber(values);
  const [top, bottom] = below ? [LINE.edge, 100 - LINE.clear] : [LINE.clear, 100 - LINE.edge];
  const yOf = (value: number): number =>
    round(top + ((high - value) / (high - low)) * (bottom - top));
  const points = values.map((value, i) => ({
    x: values.length > 1 ? round((i / (values.length - 1)) * 100) : 100,
    y: yOf(value),
  }));
  return {
    path: points.map(({ x, y }, i) => `${i === 0 ? 'M' : 'L'}${x} ${y}`).join(''),
    guides: guides.map((value) => ({ y: yOf(value), text: exact(value) })),
    dot: points.at(-1) ?? { x: 100, y: yOf(0) },
    number: { y: yOf(beside), below },
  };
}
