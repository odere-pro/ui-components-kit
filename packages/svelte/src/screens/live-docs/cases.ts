export const sections = [{ id: 'test-cases', title: 'The test cases' }] as const;

export const checks = [
  { value: 'late', label: 'Late orders' },
  { value: 'totals', label: 'Totals' },
  { value: 'mail', label: 'Mail' },
] as const;

export type Check = (typeof checks)[number]['value'];

type Case = {
  name: string;
  order: string;
  check: Check;
  expected: string;
  found: string;
};

export const cases: readonly Case[] = [
  {
    name: 'late-1',
    order: 'The day of delivery was yesterday',
    check: 'late',
    expected: 'Late',
    found: 'Late',
  },
  {
    name: 'late-2',
    order: 'The day of delivery is today',
    check: 'late',
    expected: 'Not late',
    found: 'Not late',
  },
  {
    name: 'late-3',
    order: 'The van took the order yesterday',
    check: 'late',
    expected: 'Not late',
    found: 'Late',
  },
  {
    name: 'totals-1',
    order: '3 orders of 100 kr',
    check: 'totals',
    expected: '300 kr',
    found: '300 kr',
  },
  {
    name: 'totals-2',
    order: '3 orders, 1 of them cancelled',
    check: 'totals',
    expected: '200 kr',
    found: '200 kr',
  },
  {
    name: 'totals-3',
    order: 'A store with no order',
    check: 'totals',
    expected: '0 kr',
    found: '0 kr',
  },
  { name: 'mail-1', order: 'An order is sent', check: 'mail', expected: '1 mail', found: '1 mail' },
  {
    name: 'mail-2',
    order: 'The mail server does not answer',
    check: 'mail',
    expected: 'A warning on the order',
    found: 'A warning on the order',
  },
];

export const passes = ({ expected, found }: Case): boolean => expected === found;

export const resultOf = (one: Case) =>
  passes(one)
    ? ({ value: 'pass', label: 'Pass', tone: 'pass' } as const)
    : ({ value: 'fail', label: 'Fail', tone: 'fail' } as const);

export const checkLabel = (value: Check): string =>
  checks.find((check) => check.value === value)?.label ?? '';

export const caseId = (name: string): string => `case-${name}`;

export const filterBar = {
  table: 'case-table',
  label: 'Filter by result or check',
  count: '{shown} of {total} rows in {caption}',
  filters: [
    { value: '', label: 'All' },
    { value: 'pass', label: 'Pass' },
    { value: 'fail', label: 'Fail' },
    ...checks,
  ],
};
