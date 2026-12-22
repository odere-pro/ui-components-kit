export const CHART = { width: 760, label: 280, right: 70 } as const;

const SPAN = CHART.width - CHART.label - CHART.right;
const NUMBER = /-?\d+(?:\.\d+)?/;
const HEADROOM = 1.1;
const BULLET_HEADROOM = 1.25;
const ROW_HEIGHT = 34;
const FIRST_ROW = 8;

export type Goal = { op: '<=' | '>='; value: number };
export type Segment = { x: string; w: string };
export type StackLayout = {
  segments: Segment[];
  total: number;
  target: number;
  measured: number;
  totalX: string;
  targetX: string;
  measuredW: string;
  measuredTextX: string;
};
export type BulletRow = {
  y: number;
  top: number;
  trackW: string;
  valueW: string;
  targetX: string;
  textX: string;
};
export type BulletLayout = { rows: BulletRow[]; height: number };

const fixed = (value: number): string => value.toFixed(1);
const width = (value: number): string => fixed(Math.max(value, 1));
const scaleFor = (top: number, headroom: number): number => (top > 0 ? SPAN / (top * headroom) : 0);

export const general = (value: number): string => String(Number(value.toPrecision(6)));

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

export function stackLayout(values: number[], target: number, measured: number): StackLayout {
  const total = values.reduce((sum, value) => sum + value, 0);
  const scale = scaleFor(Math.max(target, total, measured), HEADROOM);
  let x: number = CHART.label;
  const segments = values.map((value) => {
    const w = value * scale;
    const segment = { x: fixed(x), w: width(w - 2) };
    x += w;
    return segment;
  });
  const tx = CHART.label + target * scale;
  return {
    segments,
    total,
    target,
    measured,
    totalX: fixed(Math.max(x, tx) + 8),
    targetX: fixed(tx),
    measuredW: width(measured * scale),
    measuredTextX: fixed(CHART.label + measured * scale + 6),
  };
}

export function bulletLayout(rows: { value: number; target: number }[]): BulletLayout {
  let y = FIRST_ROW;
  const out = rows.map(({ value, target }) => {
    const top = Math.max(value, target) * BULLET_HEADROOM;
    const scale = scaleFor(top, 1);
    const row = {
      y,
      top,
      trackW: width(top * scale),
      valueW: width(value * scale),
      targetX: fixed(CHART.label + target * scale),
      textX: fixed(CHART.label + top * scale + 6),
    };
    y += ROW_HEIGHT;
    return row;
  });
  return { rows: out, height: y };
}
