export const readers = [
  { value: 'store', label: 'I work in a store' },
  { value: 'developer', label: 'I build the service' },
  { value: 'owner', label: 'I own the numbers' },
] as const;

export type Reader = (typeof readers)[number]['value'];

export type Question = {
  id: string;
  title: string;
  readers: readonly Reader[];
  answer: string;
  source: { label: string; href: string };
};

const file = (path: string) => ({ label: path, href: `https://example.com/store-orders/${path}` });

export const questions: readonly Question[] = [
  {
    id: 'question-late-order',
    title: 'When is an order late?',
    readers: ['store', 'owner'],
    answer: 'An order is late when its day of delivery is over and no van has it.',
    source: file('src/rules/late.ts'),
  },
  {
    id: 'question-undo-sent',
    title: 'Can I undo "Mark as sent"?',
    readers: ['store'],
    answer: 'Yes, for 10 s. After that, write to the driver, because the van has the order.',
    source: file('handbook/sent-orders.md'),
  },
  {
    id: 'question-test-data',
    title: 'Which data can I use in a test?',
    readers: ['developer'],
    answer: 'Use the orders that make seed writes. No order in them belongs to a real person.',
    source: file('scripts/seed.ts'),
  },
  {
    id: 'question-new-state',
    title: 'How do I add a state to an order?',
    readers: ['developer'],
    answer:
      'Add the state to the list of states, then run make check. It names each page to change.',
    source: file('src/rules/states.ts'),
  },
  {
    id: 'question-totals',
    title: 'Why do 2 reports have different totals?',
    readers: ['owner'],
    answer: 'The report of the day counts new orders. The report of the week counts sent orders.',
    source: file('handbook/reports.md'),
  },
];

export const numberOfQuestion = (index: number): string => `Q${String(index + 1)}`;

export const filterBar = {
  list: 'question-list',
  label: 'Filter by reader',
  count: '{shown} of {total} questions in {caption}',
  filters: [{ value: '', label: 'All' }, ...readers],
};
