import { orders, orderStates, stores } from '../shared/orders.ts';

export const rowStates = [
  ...orderStates,
  { value: 'cancelled', label: 'Cancelled', tone: 'neutral' },
] as const;
export type RowState = (typeof rowStates)[number]['value'];

export const nextSteps: Record<RowState, readonly string[]> = {
  new: ['packing', 'sent', 'cancel'],
  packing: ['sent', 'cancel'],
  late: ['sent', 'cancel'],
  sent: [],
  cancelled: [],
};

export const entriesFor = (store: string) => [
  { value: 'packing', label: 'Start packing', icon: 'document' },
  { value: 'sent', label: 'Mark as sent', icon: 'checkmark' },
  { value: 'cancel', label: 'Cancel the order', icon: 'dismiss' },
  { value: 'store', label: `Show only ${store}`, icon: 'filter' },
];

export const storeOptions = [
  { value: '', label: 'Each store' },
  ...stores.map((store) => ({ value: store, label: store })),
];

export const stateOptions = rowStates.map(({ value, label }) => ({ value, label }));

export const lead = `${String(orders.length)} orders from ${String(stores.length)} stores since Monday.`;
