import type {
  BulletChartProps,
  LineChartProps,
  StatTilesProps,
} from '@odere-pro/ui-components-kit-core';
import { orders, sumOf } from '../shared/orders.ts';

export const periods = [
  { value: 'week', label: 'This week' },
  { value: 'month', label: 'Last 4 weeks' },
];

export const late = orders.filter(({ state }) => state === 'late');

const sales = orders.reduce((sum, { total }) => sum + total, 0);
const share = (part: number, all: number): string => `${String(Math.round((part / all) * 100))}%`;

const chartTexts = { current: 'now', value: 'Orders' };
const targetTexts = {
  scale: 'Share of the target',
  value: 'Orders',
  valueKey: 'Orders',
  targetKey: 'Target',
};

type View = {
  period: string;
  tiles: StatTilesProps['tiles'];
  chart: LineChartProps;
  target: BulletChartProps;
};

const ordersOf = (day: string): number => orders.filter((order) => order.day === day).length;

const days = [
  { label: 'Monday', day: '2026-12-14' },
  { label: 'Tuesday', day: '2026-12-15' },
  { label: 'Wednesday', day: '2026-12-16' },
  { label: 'Thursday', day: '2026-12-17' },
  { label: 'Friday', day: '2026-12-18' },
];

const targets = { Södermalm: 5, Uppsala: 4, Malmö: 3, Lund: 3, Göteborg: 4, Umeå: 2 };

export const views: View[] = [
  {
    period: 'week',
    tiles: [
      { name: 'Orders', value: String(orders.length), base: '16 last week' },
      { name: 'Sales in kr', value: sumOf(sales), base: `${sumOf(18450)} last week` },
      { name: 'Late', value: String(late.length), base: '1 last week' },
      { name: 'Sent on time', value: share(orders.length - late.length, orders.length) },
    ],
    chart: {
      title: 'Orders for each day',
      unit: 'orders',
      points: days.map(({ label, day }) => ({ label, value: ordersOf(day) })),
      texts: { ...chartTexts, time: 'Day' },
    },
    target: {
      title: 'Orders of each store against the target',
      rows: Object.entries(targets).map(([label, target]) => ({
        label,
        value: orders.filter(({ store }) => store === label).length,
        target,
        unit: 'orders',
      })),
      texts: targetTexts,
    },
  },
  {
    period: 'month',
    tiles: [
      { name: 'Orders', value: '71', base: '64 the 4 weeks before' },
      { name: 'Sales in kr', value: sumOf(79860), base: `${sumOf(70240)} the 4 weeks before` },
      { name: 'Late', value: '6', base: '9 the 4 weeks before' },
      { name: 'Sent on time', value: share(65, 71) },
    ],
    chart: {
      title: 'Orders for each week',
      unit: 'orders',
      points: [
        { label: 'Week 48', value: 21 },
        { label: 'Week 49', value: 16 },
        { label: 'Week 50', value: 16 },
        { label: 'Week 51', value: orders.length },
      ],
      texts: { ...chartTexts, time: 'Week' },
    },
    target: {
      title: 'Orders of each store against the target',
      rows: [
        { label: 'Södermalm', value: 19, target: 20, unit: 'orders' },
        { label: 'Uppsala', value: 13, target: 16, unit: 'orders' },
        { label: 'Malmö', value: 13, target: 12, unit: 'orders' },
        { label: 'Lund', value: 9, target: 12, unit: 'orders' },
        { label: 'Göteborg', value: 12, target: 16, unit: 'orders' },
        { label: 'Umeå', value: 5, target: 8, unit: 'orders' },
      ],
      texts: targetTexts,
    },
  },
];
