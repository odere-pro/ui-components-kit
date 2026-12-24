import { late, views } from '../overview/data.ts';
import { kronor, orders, stores } from '../shared/orders.ts';

const [week] = views;
if (week === undefined) throw new Error('the overview has no view of the week');

export const { tiles, chart, target } = week;

const salesOf = (list: readonly { total: number }[]): number =>
  list.reduce((sum, { total }) => sum + total, 0);

const rowOf = (label: string, own: typeof orders) => ({
  label,
  orders: own.length,
  late: own.filter(({ state }) => state === 'late').length,
  sales: kronor(salesOf(own)),
});

export const storeRows = stores.map((store) =>
  rowOf(
    store,
    orders.filter((order) => order.store === store),
  ),
);
export const allStores = rowOf('All stores', orders);

const reached = target.rows.filter((row) => row.value >= row.target).map(({ label }) => label);
const most = chart.points.reduce((best, point) => (point.value > best.value ? point : best));

export const texts = {
  title: `${String(orders.length)} orders, and ${String(late.length)} of them are late`,
  lead: `The stores sold for ${allStores.sales}, more than last week. The late orders wait for the same box, and Malmö has enough of them.`,
  days: `${most.label} was the busiest day, with ${String(most.value)} orders. Monday had only ${String(chart.points[0]?.value)}.`,
  targets: `${reached.slice(0, -1).join(', ')} and ${reached.at(-1) ?? ''} reached the target. Each of the other ${String(stores.length - reached.length)} stores is 1 order short.`,
};

export const nextSteps = [
  { text: 'Malmö sends 12 boxes M: 4 to Lund, 4 to Uppsala and 4 to Umeå.' },
  { text: 'The 3 stores send the late orders on the day that the boxes come.' },
  { text: 'From week 52, agent-2 tells the office when a store has less than 10 boxes M.' },
];

export const sections = [
  { id: 'numbers', label: 'The numbers' },
  { id: 'days', label: 'The days' },
  { id: 'targets', label: 'The targets' },
  { id: 'late', label: 'The late orders' },
  { id: 'stores', label: 'All stores' },
  { id: 'next', label: 'Next steps' },
  { id: 'about', label: 'About this report' },
] as const;

type SectionId = (typeof sections)[number]['id'];

export const titleOf = (id: SectionId): string =>
  sections.find((section) => section.id === id)?.label ?? '';

export { late };
