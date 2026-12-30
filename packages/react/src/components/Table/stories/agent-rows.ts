export const agentRows = [
  { name: 'Order 2178', first: true, last: false },
  { name: 'Order 2184', first: false, last: false },
  { name: 'Order 2190', first: false, last: true },
];

export const agentTable = {
  caption: 'Orders to pack',
  head: ['Letter', 'Order', 'Box'],
  rows: agentRows.map(({ name }) => ['Read', name, 'Pack']),
  rowHeader: 1,
};
