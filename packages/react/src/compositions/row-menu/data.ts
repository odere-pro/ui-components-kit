export const statuses = [
  { value: 'waiting', label: 'Waiting', tone: 'warn' },
  { value: 'sent', label: 'Sent', tone: 'pass' },
  { value: 'cancelled', label: 'Cancelled', tone: 'neutral' },
] as const;

export type State = (typeof statuses)[number]['value'];

export const orders: { number: string; store: string; status: State; total: string }[] = [
  { number: '1042', store: 'Södermalm', status: 'waiting', total: '1 240 kr' },
  { number: '1041', store: 'Uppsala', status: 'sent', total: '385 kr' },
  { number: '1040', store: 'Malmö', status: 'waiting', total: '2 910 kr' },
  { number: '1039', store: 'Södermalm', status: 'waiting', total: '97 kr' },
  { number: '1038', store: 'Lund', status: 'cancelled', total: '640 kr' },
];

export const entries = [
  { value: 'sent', label: 'Mark as sent', icon: 'checkmark' },
  { value: 'top', label: 'Move to the top', icon: 'pin' },
  { value: 'cancelled', label: 'Cancel the order', icon: 'dismiss' },
];
