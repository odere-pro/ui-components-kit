import {
  boolean,
  defineContract,
  listOf,
  number,
  optional,
  shape,
  string,
  type PropsOf,
} from '../schema.ts';

export const reviewPanel = defineContract({
  name: 'ReviewPanel',
  group: 'component',
  props: {
    task: string(),
    files: listOf(shape({ file: string(), added: number(), removed: number() })),
    closed: optional(boolean()),
    commitLabel: string(),
  },
  fixtures: {
    default: {
      task: 'Count only the open orders',
      files: [
        { file: 'src/report.ts', added: 4, removed: 1 },
        { file: 'src/report.test.ts', added: 12, removed: 0 },
      ],
      commitLabel: 'Commit',
    },
    closed: {
      task: 'Count only the open orders',
      files: [{ file: 'src/report.ts', added: 4, removed: 1 }],
      closed: true,
      commitLabel: 'Commit',
    },
    long: {
      task: 'Count only the open orders of each store and write the totals into the weekly report',
      files: Array.from({ length: 10 }, (_, i) => ({
        file: `src/reports/weekly/stores/store-${i + 1}/a-file-with-a-long-name.ts`,
        added: 10 * (i + 1),
        removed: i,
      })),
      commitLabel: 'Commit the changes',
    },
  },
});

export type ReviewPanelProps = PropsOf<typeof reviewPanel>;
