export const stores = ['Södermalm', 'Uppsala', 'Malmö', 'Lund', 'Göteborg', 'Umeå'] as const;
export type Store = (typeof stores)[number];

export const orderStates = [
  { value: 'new', label: 'New', tone: 'neutral' },
  { value: 'packing', label: 'Packing', tone: 'neutral' },
  { value: 'late', label: 'Late', tone: 'warn' },
  { value: 'sent', label: 'Sent', tone: 'pass' },
] as const;
export type OrderState = (typeof orderStates)[number]['value'];

export type Order = {
  number: string;
  store: Store;
  day: string;
  items: number;
  total: number;
  state: OrderState;
};

type Row = [number, Store, string, number, number, OrderState];

const rows: Row[] = [
  [2184, 'Södermalm', '2026-12-18', 3, 1240, 'new'],
  [2183, 'Göteborg', '2026-12-18', 1, 385, 'new'],
  [2182, 'Malmö', '2026-12-18', 6, 2910, 'packing'],
  [2181, 'Uppsala', '2026-12-18', 2, 640, 'packing'],
  [2180, 'Södermalm', '2026-12-17', 4, 1815, 'packing'],
  [2179, 'Umeå', '2026-12-17', 1, 97, 'sent'],
  [2178, 'Lund', '2026-12-17', 2, 748, 'late'],
  [2177, 'Göteborg', '2026-12-17', 5, 2260, 'sent'],
  [2176, 'Malmö', '2026-12-17', 1, 219, 'sent'],
  [2175, 'Uppsala', '2026-12-16', 3, 1129, 'late'],
  [2174, 'Södermalm', '2026-12-16', 2, 560, 'sent'],
  [2173, 'Lund', '2026-12-16', 7, 3475, 'sent'],
  [2172, 'Umeå', '2026-12-16', 2, 890, 'late'],
  [2171, 'Göteborg', '2026-12-15', 1, 149, 'sent'],
  [2170, 'Malmö', '2026-12-15', 4, 1690, 'sent'],
  [2169, 'Södermalm', '2026-12-15', 2, 725, 'sent'],
  [2168, 'Uppsala', '2026-12-15', 1, 310, 'sent'],
  [2167, 'Lund', '2026-12-14', 3, 1045, 'sent'],
];

export const orders: readonly Order[] = rows.map(([number, store, day, items, total, state]) => ({
  number: String(number),
  store,
  day,
  items,
  total,
  state,
}));

const THOUSANDS = /\B(?=(\d{3})+$)/g;

export const sumOf = (sum: number): string => String(sum).replace(THOUSANDS, '\u00a0');

export const kronor = (sum: number): string => `${sumOf(sum)}\u00a0kr`;

export const stateOf = (state: OrderState): (typeof orderStates)[number] => {
  const found = orderStates.find(({ value }) => value === state);
  if (found === undefined) throw new Error(`${state} is not a state of an order`);
  return found;
};
