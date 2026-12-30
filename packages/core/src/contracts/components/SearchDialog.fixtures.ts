const texts = {
  label: 'Search the shop',
  fieldLabel: 'Search orders, stores and reports',
  closeLabel: 'Close the search',
  resultsLabel: 'Results',
  count: 'Results: {shown}',
  emptyText: 'Nothing matches. Try the number of an order or the name of a store.',
  controlKey: 'Ctrl',
};

const filters = [
  { value: '', label: 'All' },
  { value: 'order', label: 'Orders' },
  { value: 'store', label: 'Stores' },
  { value: 'report', label: 'Reports' },
];

const actions = {
  label: 'Actions',
  items: [{ label: 'New order', value: 'new-order', icon: 'add' }],
};

const order1042 = {
  label: 'Order 1042',
  href: '/orders/1042',
  icon: 'document',
  context: 'Södermalm',
  endText: 'Waiting',
  filter: 'order',
};

const order1039 = {
  label: 'Order 1039',
  href: '/orders/1039',
  icon: 'document',
  context: 'Uppsala',
  endText: 'Waiting',
  filter: 'order',
};

const stores = [
  { label: 'Södermalm', href: '/stores/14', icon: 'home', filter: 'store' },
  { label: 'Uppsala', href: '/stores/9', icon: 'home', filter: 'store' },
];

const sales = {
  label: 'Sales of the week',
  href: '/reports/sales',
  icon: 'data_bar_vertical',
  endText: 'Monday',
  filter: 'report',
};

const shop = {
  ...texts,
  filtersLabel: 'Type of result',
  filters,
  groups: [
    { label: 'Open now', items: [order1042, order1039] },
    { label: 'Seen before', items: [...stores, sales] },
    actions,
  ],
  hints: [
    { label: 'Move', keys: ['↑', '↓'] },
    { label: 'Open', keys: ['↵'] },
    { label: 'Close', keys: ['Esc'] },
  ],
};

const orderActions = [
  { value: 'copy', label: 'Copy the link', icon: 'link' },
  { value: 'assign', label: 'Give it to a store', icon: 'home' },
];

const endKeys = {
  ...shop,
  filterKeys: true,
  markFirst: true,
  actionsLabel: 'Actions',
  composeLabel: 'Compose',
  altKey: 'Alt',
  groups: [
    {
      label: 'Open now',
      items: [
        { ...order1042, actions: orderActions },
        { ...order1039, actions: orderActions },
      ],
    },
    { label: 'Seen before', items: [...stores, sales] },
    actions,
  ],
  hints: [
    { label: 'Close', keys: ['Esc'] },
    { label: 'Change type', keys: ['←', '→'] },
    { label: 'Filters', keys: ['/'] },
  ],
};

const marks = {
  ...endKeys,
  groups: [
    {
      label: 'Open now',
      items: [
        {
          ...order1042,
          actions: orderActions,
          mark: 'warn' as const,
          markLabel: 'Needs an answer',
        },
        {
          ...order1039,
          actions: orderActions,
          endText: 'Not sent',
          mark: 'fail' as const,
          markLabel: 'Could not be sent',
        },
      ],
    },
    {
      label: 'Seen before',
      items: [
        ...stores,
        { ...sales, endText: 'Ready', mark: 'pass' as const, markLabel: 'Ready to read' },
      ],
    },
    actions,
  ],
};

export const searchDialogFixtures = {
  default: shop,
  onlyResults: {
    ...texts,
    shortcut: 'off',
    searchPage: '/search',
    groups: [
      {
        label: 'Pages',
        items: [
          { label: 'Orders', href: '/orders' },
          { label: 'Stores', href: '/stores' },
          { label: 'Reports', href: '/reports' },
        ],
      },
    ],
  },
  loading: { ...texts, loading: true, loadingText: 'Loading the results', groups: [] },
  remote: {
    ...texts,
    remote: true,
    loadingText: 'Loading the results',
    icons: ['document', 'home'],
    groups: [actions],
  },
  slashKey: { ...shop, slashKey: true },
  omitButton: { ...shop, omitButton: true },
  filterKeys: { ...shop, filterKeys: true },
  markFirst: { ...shop, markFirst: true },
  endKeys,
  marks,
  resultKeys: {
    ...shop,
    markFirst: true,
    groups: [
      { label: 'Open now', items: [order1042, order1039] },
      {
        label: 'Actions',
        items: [
          {
            label: 'New order',
            value: 'new-order',
            icon: 'add',
            keys: ['Ctrl', 'I'],
            macKeys: ['⌘', 'I'],
          },
          { label: 'Show the log', value: 'log', icon: 'document', keys: ['F2'] },
        ],
      },
    ],
  },
  cut: {
    ...shop,
    remote: true,
    loadingText: 'Loading the results',
    cutText: '{shown} of {total} results show. Write more to find the others.',
    total: 128,
  },
  long: {
    ...texts,
    label: 'Search the orders, the stores and the reports of the shop',
    fieldLabel: 'Search the orders, the stores and the reports of the last twelve months',
    filtersLabel: 'Type of result',
    filters: [
      ...filters,
      { value: 'supplier', label: 'Suppliers and their contracts' },
      { value: 'return', label: 'Returns of the season' },
    ],
    groups: [
      {
        label: 'Orders that wait for an answer from the store for more than two weeks',
        items: [
          {
            label: 'The order of the winter jackets that the store in Södermalm wants to change',
            href: '/orders/1042',
            icon: 'document',
            context: 'Södermalm, the store at the square',
            endText: 'Waiting for the supplier',
            filter: 'order',
          },
          {
            label: 'export-2026-12-23-all-stores-all-orders-with-the-names-of-the-files.csv',
            href: '/reports/export',
            icon: 'data_bar_vertical',
            endText: '23 December',
            filter: 'report',
          },
        ],
      },
    ],
    hints: [
      { label: 'Move to the next result', keys: ['↑', '↓'] },
      { label: 'Open the marked result', keys: ['↵'] },
      { label: 'Close the search', keys: ['Esc'] },
    ],
  },
};
