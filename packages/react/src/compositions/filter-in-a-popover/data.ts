export const states = [
  { value: 'waiting', label: 'Waiting', tone: 'warn' },
  { value: 'sent', label: 'Sent', tone: 'pass' },
  { value: 'cancelled', label: 'Cancelled', tone: 'neutral' },
] as const;

type State = (typeof states)[number]['value'];

export const orders: { number: string; store: string; state: State; total: string }[] = [
  { number: '1042', store: 'Södermalm', state: 'waiting', total: '1\u00a0240\u00a0kr' },
  { number: '1041', store: 'Uppsala', state: 'sent', total: '385\u00a0kr' },
  { number: '1040', store: 'Malmö', state: 'waiting', total: '2\u00a0910\u00a0kr' },
  { number: '1039', store: 'Södermalm', state: 'waiting', total: '97\u00a0kr' },
  { number: '1038', store: 'Malmö', state: 'cancelled', total: '640\u00a0kr' },
  { number: '1037', store: 'Södermalm', state: 'sent', total: '1\u00a0105\u00a0kr' },
  { number: '1036', store: 'Uppsala', state: 'waiting', total: '450\u00a0kr' },
  { number: '1035', store: 'Södermalm', state: 'cancelled', total: '212\u00a0kr' },
];

export const stores = [
  { value: '', label: 'Each store' },
  ...[...new Set(orders.map(({ store }) => store))].map((store) => ({
    value: store,
    label: store,
  })),
];
