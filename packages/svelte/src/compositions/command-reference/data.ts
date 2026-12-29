export const sections = [{ id: 'commands', title: 'Commands' }] as const;

export const groups = [
  { value: 'run', label: 'Set up and run' },
  { value: 'test', label: 'Test' },
  { value: 'data', label: 'Data' },
  { value: 'release', label: 'Release' },
] as const;

export type Group = (typeof groups)[number]['value'];

export type Command = { command: string; task: string; group: Group };

export const commands: readonly Command[] = [
  { command: 'make install', task: 'Installs the packages', group: 'run' },
  { command: 'make start', task: 'Starts the service', group: 'run' },
  { command: 'make stop', task: 'Stops the service and its database', group: 'run' },
  { command: 'make check', task: 'Runs each check before a commit', group: 'test' },
  { command: 'make test unit', task: 'Tests the rules of an order', group: 'test' },
  { command: 'make test pages', task: 'Opens each page in a browser', group: 'test' },
  { command: 'make measure', task: 'Measures the time of the order page', group: 'test' },
  { command: 'make seed', task: 'Writes the orders of 1 week', group: 'data' },
  { command: 'make backup', task: 'Copies the database to a file', group: 'data' },
  { command: 'make release', task: 'Builds a version and gives it a number', group: 'release' },
];

export const groupLabel = (value: Group): string =>
  groups.find((group) => group.value === value)?.label ?? '';

export const rowId = (command: string): string => `command-${command.replaceAll(' ', '-')}`;

export const filterBar = {
  table: 'command-table',
  label: 'Filter by group',
  count: '{shown} of {total} rows in {caption}',
  filters: [{ value: '', label: 'All' }, ...groups],
};
