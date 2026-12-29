export type BarListBar = { readonly fill: `${number}%`; readonly hasTrack: boolean };

type Row = { readonly value: number; readonly limit?: number | undefined };

const percent = (value: number, full: number): number => {
  if (value <= 0) return 0;
  if (value >= full) return 100;
  return Math.min(99, Math.max(1, Math.round((value / full) * 100)));
};

export const barListRows = (
  rows: readonly Row[],
  max?: number,
): readonly (BarListBar | undefined)[] => {
  const hasTrack = rows.some(({ limit }) => limit !== undefined);
  const largest = max ?? Math.max(0, ...rows.map(({ value }) => value));
  return rows.map(({ value, limit }) => {
    const full = hasTrack ? limit : largest;
    if (value < 0 || full === undefined) return undefined;
    return { fill: `${percent(value, full)}%`, hasTrack };
  });
};
