import type { Code } from '../shared/code.ts';

export const sections = [
  { id: 'install', title: 'Install the service' },
  { id: 'check-the-run', title: 'Check that it runs' },
] as const;

export const tools = [
  ['Node.js', '26', 'Runs the service'],
  ['pnpm', '12', 'Installs the packages'],
  ['PostgreSQL', '18', 'Keeps the orders'],
];

type Step = { text: string; command?: string; code?: Code };

export const steps: readonly Step[] = [
  {
    text: 'Get the code.',
    code: {
      language: 'Shell',
      description: 'the command that gets the code',
      pieces: [['git clone https://example.com/store-orders.git']],
    },
  },
  { text: 'Open its folder:', command: 'cd store-orders' },
  { text: 'Install the packages:', command: 'pnpm install' },
  {
    text: 'Fill the database with the orders of 1 week. Then start the service.',
    code: {
      language: 'Shell',
      description: 'the commands that start the service',
      pieces: [
        ['# The first start takes 20 s', 'comment'],
        ['\nmake seed '],
        ['--week', 'option'],
        ['\nmake start '],
        ['PORT', 'name'],
        ['=8080'],
      ],
    },
  },
];

export const warning = {
  label: 'Use a test database',
  text: 'The command make seed deletes each order before it writes the new ones.',
};

export const call: Code = {
  language: 'Shell',
  description: 'the call that reads the state',
  pieces: [['curl '], ['--silent', 'option'], [' http://localhost:8080/health']],
};

export const answer: Code = {
  language: 'JSON',
  description: 'the answer of the service',
  pieces: [
    ['{\n  '],
    ['"state"', 'name'],
    [': '],
    ['"ready"', 'string'],
    [',\n  '],
    ['"orders"', 'name'],
    [': 183\n}'],
  ],
};

export const otherPort = 'make start PORT=8081';
