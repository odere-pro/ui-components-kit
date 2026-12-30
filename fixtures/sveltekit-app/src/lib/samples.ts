import { agentParts, components, layouts, type Contract } from '@odere-pro/ui-components-kit-core';

export type Values = Record<string, unknown>;

const contracts: readonly Contract[] = [...components, ...layouts, ...agentParts];

export const names = contracts.map(({ name }) => name).sort();

export const entries = () => names.map((name) => ({ name }));

const filled = () => ({ filledLabel: 'Filled by agent-2' });

const own: Record<string, (copy: number) => Values> = {
  Autocomplete: filled,
  CardGrid: () => ({
    arrange: true,
    earlierLabel: 'Move {card} earlier',
    laterLabel: 'Move {card} later',
    removeLabel: 'Remove {card}',
    movedText: '{card} is now {place} of {total}',
    removedText: '{card} is removed',
  }),
  Checkbox: () => ({ indeterminate: true }),
  CheckboxGroup: filled,
  DataTable: (copy) => ({ id: `orders-${copy}`, stickyHead: true }),
  Dialog: (copy) => ({ id: `dialog-${copy}` }),
  ErrorSummary: (copy) => ({
    errors: [{ name: `store-${copy}`, text: 'Name: Give the store a name.' }],
  }),
  Field: filled,
  FileField: () => ({ dropLabel: 'Drop a CSV file here, or choose one.' }),
  Figure: () => ({ openLabel: 'Open large', closeLabel: 'Close' }),
  FilterBar: (copy) => ({ table: `orders-${copy}` }),
  Frame: () => ({ rightLabel: 'On this page', sideControls: true }),
  Kbd: () => ({ macKeys: ['⌘', 'K'], macLabel: 'Command K' }),
  MultiSelect: filled,
  OptionGroup: filled,
  Part: (copy) => ({ id: `part-${copy}`, number: String(copy) }),
  PartNav: () => ({
    parts: [
      { id: 'start', number: '1', label: 'Start' },
      { id: 'use', number: '2', label: 'Use it' },
    ],
  }),
  ProgressBar: () => ({ detail: 'Part 1', detailTemplate: 'Part {part} of {total}' }),
  Section: (copy) => ({ id: `section-${copy}` }),
  Select: filled,
  Slider: filled,
  Table: () => ({ stickyHead: true }),
  TagField: () => ({
    label: 'Cities',
    values: ['Malmö'],
    addLabel: 'Add',
    removeLabel: 'Remove {entry}',
    addedText: '{entry} is added',
    removedText: '{entry} is removed',
    knownText: '{entry} is in the list already',
  }),
  Tabs: (copy) => ({
    items: [
      { value: 'facts', label: 'Facts', panel: `facts-${copy}` },
      { value: 'stock', label: 'Stock', panel: `stock-${copy}` },
    ],
  }),
  TextArea: filled,
  Toc: (copy) => ({
    part: String(copy),
    items: [
      { id: `first-${copy}`, label: 'First' },
      { id: `second-${copy}`, label: 'Second' },
    ],
  }),
};

const fixturesOf = (name: string): Values[] => {
  const contract = contracts.find((item) => item.name === name);
  if (contract === undefined) throw new Error(`samples: no contract ${name}`);
  const values = Object.values(contract.fixtures) as Values[];
  return name === 'Dialog' ? values.map((given) => ({ ...given, open: undefined })) : values;
};

export const countOf = (name: string): number => fixturesOf(name).length;

export const pairOf = (name: string, index = 0): Values[] =>
  [1, 2].map((copy) => ({
    ...fixturesOf(name)[index],
    ...(index === 0 ? own[name]?.(copy) : ownId(name, copy)),
  }));

const ownId = (name: string, copy: number): Values => {
  const { id, table } = own[name]?.(copy) ?? {};
  return { ...(id === undefined ? {} : { id }), ...(table === undefined ? {} : { table }) };
};
