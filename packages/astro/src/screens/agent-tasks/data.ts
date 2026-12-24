import { changed, type Task } from './tasks.ts';

export const question = {
  title: 'How long does the cart of a guest stay?',
  text: 'A guest has no account. The shop keeps the cart of a guest for 1 day now.',
  options: [
    { value: '30', label: '30 days, as for each customer' },
    { value: '1', label: '1 day, as now' },
  ],
};

export const failure = {
  message: 'The photo service did not answer. 46 of 60 photos are ready.',
  detail: 'Step 3 of 3, after 30 s',
};

export const tasks: readonly Task[] = [
  {
    id: 'delivery-day',
    title: 'Show the day of the delivery',
    agent: 'agent-1',
    branch: 'delivery-day',
    age: '12 min',
    phases: ['ready', 'done'],
    files: [
      changed(
        'order-page.ts',
        {
          id: 'day',
          lines: [
            { change: 'same', text: 'const order = await readOrder(id);' },
            { change: 'added', text: 'const day = deliveryDay(order.sent);' },
          ],
        },
        {
          id: 'text',
          lines: [
            { change: 'removed', text: "show('Your order is on its way.');" },
            { change: 'added', text: 'show(`Your order comes on ${day}.`);' },
          ],
        },
      ),
      changed('delivery.ts', {
        id: 'next-day',
        lines: [
          { change: 'added', text: 'export const deliveryDay = (sent: Day) =>' },
          { change: 'added', text: '  nextWorkDay(sent).name;' },
        ],
      }),
    ],
    steps: [
      {
        title: 'Read the order page',
        tool: 'read_file',
        input: 'order-page.ts',
        seconds: 4,
        output: '64 lines',
      },
      {
        title: 'Read the calendar',
        tool: 'read_file',
        input: 'calendar.ts',
        seconds: 3,
        output: '28 lines',
      },
      {
        title: 'Test the web shop',
        tool: 'run_tests',
        input: 'make test',
        seconds: 48,
        output: '212 tests pass',
      },
    ],
  },
  {
    id: 'cart-days',
    title: 'Keep a cart for 30 days',
    agent: 'agent-3',
    branch: 'cart-days',
    age: '26 min',
    phases: ['question', 'working'],
    files: [{ file: 'cart.ts', added: 3, removed: 1, hunks: [] }],
    steps: [
      {
        title: 'Read the cart',
        tool: 'read_file',
        input: 'cart.ts',
        seconds: 5,
        output: '91 lines',
      },
    ],
    last: {
      question: {
        title: 'Ask about the cart of a guest',
        tool: 'ask',
        input: 'guest cart',
        seconds: 1,
      },
      working: { title: 'Write the change', tool: 'write_file', input: 'cart.ts', seconds: 2 },
    },
  },
  {
    id: 'small-photos',
    title: 'Make the photos load faster',
    agent: 'agent-5',
    branch: 'small-photos',
    age: '41 min',
    phases: ['error', 'working', 'ready', 'done'],
    files: [
      changed('photos.ts', {
        id: 'width',
        lines: [
          { change: 'removed', text: 'export const PHOTO_WIDTH = 2400;' },
          { change: 'added', text: 'export const PHOTO_WIDTH = 1200;' },
        ],
      }),
    ],
    steps: [
      {
        title: 'Read the photo settings',
        tool: 'read_file',
        input: 'photos.ts',
        seconds: 2,
        output: '17 lines',
      },
      {
        title: 'Measure the product page',
        tool: 'measure_page',
        input: '/products',
        seconds: 21,
        output: '3.8 s with 60 photos',
      },
    ],
    last: {
      error: {
        title: 'Make 60 photos',
        tool: 'make_photos',
        input: 'photos/',
        seconds: 30,
        output: 'No answer after 30 s',
      },
      working: {
        title: 'Make the last 14 photos',
        tool: 'make_photos',
        input: 'photos/',
        seconds: 1,
      },
    },
  },
  {
    id: 'low-stock',
    title: 'Warn a store when a box is low',
    agent: 'agent-2',
    branch: 'low-stock',
    age: '4 min',
    phases: ['working'],
    files: [
      { file: 'stock.ts', added: 14, removed: 2, hunks: [] },
      { file: 'stock.test.ts', added: 22, removed: 0, hunks: [] },
    ],
    steps: [
      {
        title: 'Read the stock',
        tool: 'read_file',
        input: 'stock.ts',
        seconds: 4,
        output: '120 lines',
      },
      {
        title: 'Read the use of box M',
        tool: 'read_file',
        input: 'boxes.csv',
        seconds: 6,
        output: '10 boxes in 1 week',
      },
    ],
    last: {
      working: { title: 'Test the warning', tool: 'run_tests', input: 'make test', seconds: 17 },
    },
  },
  {
    id: 'late-orders',
    title: 'Count the late orders of each store',
    agent: 'agent-4',
    branch: 'late-orders',
    age: '1 min',
    phases: ['working'],
    files: [{ file: 'report.ts', added: 6, removed: 0, hunks: [] }],
    steps: [
      {
        title: 'Read the report',
        tool: 'read_file',
        input: 'report.ts',
        seconds: 3,
        output: '42 lines',
      },
    ],
    last: {
      working: { title: 'Write the count', tool: 'write_file', input: 'report.ts', seconds: 9 },
    },
  },
  {
    id: 'sum-format',
    title: 'Write each sum with a space',
    agent: 'agent-1',
    branch: 'sum-format',
    age: '2 h',
    phases: ['done'],
    files: [{ file: 'format.ts', added: 5, removed: 3, hunks: [] }],
    steps: [
      {
        title: 'Read the format',
        tool: 'read_file',
        input: 'format.ts',
        seconds: 2,
        output: '19 lines',
      },
      {
        title: 'Test the web shop',
        tool: 'run_tests',
        input: 'make test',
        seconds: 44,
        output: '208 tests pass',
      },
    ],
  },
];
