import type { tableChoices } from '@odere-pro/ui-components-kit-core';

export type Store = { name: string; city: string; orders: number };

export const stores: readonly Store[] = [
  { name: 'North', city: 'Uppsala', orders: 3 },
  { name: 'Old town', city: 'Stockholm', orders: 12 },
  { name: 'South', city: 'Malmö', orders: 2 },
];

export const texts = {
  caption: 'Orders of each store',
  head: ['Store', 'City', 'Orders'],
  numeric: [2],
  sortable: [0, 1, 2],
  chooseRows: true,
};

export const rowOf = ({ name, city, orders }: Store): string[] => [name, city, String(orders)];

const valueOf = (store: Store, column: number): string | number =>
  [store.name, store.city, store.orders][column] ?? '';

export const sorted = ({ column, direction }: tableChoices.TableSort): Store[] => {
  const turn = direction === 'ascending' ? 1 : -1;
  return [...stores].sort((one, other) => {
    const [a, b] = [valueOf(one, column), valueOf(other, column)];
    return turn * (typeof a === 'number' ? a - Number(b) : a.localeCompare(String(b), 'en'));
  });
};
