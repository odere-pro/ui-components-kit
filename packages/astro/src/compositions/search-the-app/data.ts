const orders = [
  { number: '1042', store: 'Södermalm', state: 'Waiting', text: '3 jackets, 1 240 kr' },
  { number: '1041', store: 'Uppsala', state: 'Sent', text: '1 lamp, 385 kr' },
  { number: '1040', store: 'Malmö', state: 'Waiting', text: '6 chairs, 2 910 kr' },
];

const stores = [
  { id: 'sodermalm', title: 'Södermalm', text: 'Open from 10:00 to 19:00' },
  { id: 'uppsala', title: 'Uppsala', text: 'Open from 09:00 to 18:00' },
  { id: 'malmo', title: 'Malmö', text: 'Closed this week' },
];

const reports = [
  { id: 'sales', title: 'Sales of the week', text: 'Written each Monday' },
  { id: 'returns', title: 'Returns of the month', text: 'Written on the first day' },
];

export const sections = [
  {
    id: 'orders',
    title: 'Orders',
    cards: orders.map(({ number, store, state, text }) => ({
      id: `order-${number}`,
      label: `${store}, ${state.toLowerCase()}`,
      title: `Order ${number}`,
      text,
    })),
  },
  {
    id: 'stores',
    title: 'Stores',
    cards: stores.map(({ id, ...store }) => ({ id: `store-${id}`, label: 'Store', ...store })),
  },
  {
    id: 'reports',
    title: 'Reports',
    cards: reports.map(({ id, ...report }) => ({ id: `report-${id}`, label: 'Report', ...report })),
  },
];

export const filters = [
  { value: '', label: 'All' },
  { value: 'order', label: 'Orders' },
  { value: 'store', label: 'Stores' },
  { value: 'report', label: 'Reports' },
];

export const groups = [
  {
    label: 'Orders',
    items: orders.map(({ number, store, state }) => ({
      label: `Order ${number}`,
      href: `#order-${number}`,
      icon: 'document',
      context: store,
      endText: state,
      filter: 'order',
    })),
  },
  {
    label: 'Stores',
    items: stores.map(({ id, title }) => ({
      label: title,
      href: `#store-${id}`,
      icon: 'home',
      filter: 'store',
    })),
  },
  {
    label: 'Reports',
    items: reports.map(({ id, title }) => ({
      label: title,
      href: `#report-${id}`,
      icon: 'data_bar_vertical',
      filter: 'report',
    })),
  },
  { label: 'Actions', items: [{ label: 'Show less detail', value: 'less', icon: 'eye_off' }] },
];

export const hints = [
  { label: 'Move', keys: ['↑', '↓'] },
  { label: 'Open', keys: ['↵'] },
  { label: 'Close', keys: ['Esc'] },
];
