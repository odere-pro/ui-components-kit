import { orders, stores } from '../shared/orders.ts';
import type { Values } from './checks.ts';

export const places = [
  { value: '', label: 'Choose a store' },
  ...stores.map((store) => ({ value: store, label: store })),
];

export const items = [
  'Box S',
  'Box M',
  'Box L',
  'Gift paper',
  'Label roll',
  'Packing tape',
  'Paper bag',
  'Price tags',
  'Receipt roll',
  'Shelf, 80 cm',
  'Shelf, 120 cm',
  'Winter coats',
  'Winter shoes',
  'Wool hats',
];

export const openOrders = orders
  .filter(({ state }) => state === 'new' || state === 'packing')
  .map(({ number, store }) => ({ value: number, label: `${number}, ${store}` }));

export const care = [
  { value: 'cold', label: 'Cold goods' },
  { value: 'glass', label: 'Glass' },
  { value: 'call', label: 'Call the store first' },
];

export const labels = {
  from: 'From',
  to: 'To',
  day: 'Day',
  time: 'Time',
  item: 'Item',
  boxes: 'Boxes',
  van: 'Kind of van',
  list: 'Packing list',
};

type Step = { name: keyof Values; words: string; value: string[] };

export const steps: Step[] = [
  { name: 'from', words: 'agent-2 finds the store with the goods', value: ['Malmö'] },
  { name: 'to', words: 'agent-2 finds the store that waits', value: ['Uppsala'] },
  { name: 'day', words: 'agent-2 picks the day', value: ['2026-12-19'] },
  { name: 'time', words: 'agent-2 picks the time', value: ['07:00'] },
  { name: 'item', words: 'agent-2 writes the item', value: ['Box M'] },
  { name: 'boxes', words: 'agent-2 counts the boxes', value: ['7'] },
  {
    name: 'orders',
    words: 'agent-2 picks the orders on the way',
    value: ['2184', '2181', '2180'],
  },
  { name: 'care', words: 'agent-2 reads what the goods need', value: ['call'] },
  { name: 'van', words: 'agent-2 picks the van', value: ['large'] },
  { name: 'free', words: 'agent-2 reads how full the van is', value: ['40'] },
  {
    name: 'note',
    words: 'agent-2 writes the note',
    value: [
      'Stop at Södermalm first. Orders 2184 and 2180 are for that store. Uppsala gets order 2181 and 4 boxes M.',
    ],
  },
];
