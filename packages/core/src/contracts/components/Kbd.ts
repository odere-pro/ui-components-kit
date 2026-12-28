import { defineContract, listOf, optional, string, type PropsOf } from '../schema.ts';
import { problemsOf } from '../given.ts';

export const kbd = defineContract({
  name: 'Kbd',
  group: 'component',
  props: {
    keys: listOf(string()),
    label: optional(string()),
    macKeys: optional(listOf(string())),
    macLabel: optional(string()),
    joinText: optional(string()),
  },
  fixtures: {
    default: { keys: ['Ctrl', 'K'], label: 'Control K' },
    mac: {
      keys: ['Ctrl', 'K'],
      label: 'Control K',
      macKeys: ['⌘', 'K'],
      macLabel: 'Command K',
    },
    oneKey: { keys: ['Esc'], label: 'Escape' },
    sequence: { keys: ['G', 'S'], joinText: 'then' },
  },
});

export type KbdProps = PropsOf<typeof kbd>;

export const kbdProblems = problemsOf(kbd.props, ({ macKeys, label, macLabel }) =>
  macKeys !== undefined && (label === undefined) !== (macLabel === undefined)
    ? ['macKeys: label and macLabel come together']
    : [],
);
