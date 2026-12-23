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
import { problemsOf } from '../given.ts';
import { countProblems, emptyText } from '../problems.ts';

export const reviewPanel = defineContract({
  name: 'ReviewPanel',
  group: 'component',
  props: {
    task: string(),
    files: listOf(shape({ file: string(), added: number(), removed: number() })),
    currentFile: optional(string()),
    closed: optional(boolean()),
    commitLabel: string(),
    closedLabel: string(),
    addedText: string(),
    removedText: string(),
  },
  fixtures: {
    default: {
      task: 'Count only the open orders',
      files: [
        { file: 'src/report.ts', added: 4, removed: 1 },
        { file: 'src/report.test.ts', added: 12, removed: 0 },
      ],
      commitLabel: 'Commit',
      closedLabel: 'Committed',
      addedText: 'Added',
      removedText: 'Removed',
    },
    closed: {
      task: 'Count only the open orders',
      files: [{ file: 'src/report.ts', added: 4, removed: 1 }],
      closed: true,
      commitLabel: 'Commit',
      closedLabel: 'Committed',
      addedText: 'Added',
      removedText: 'Removed',
    },
    long: {
      task: 'Count only the open orders of each store and write the totals into the weekly report',
      files: Array.from({ length: 10 }, (_, i) => ({
        file: `src/reports/weekly/stores/store-${i + 1}/a-file-with-a-long-name.ts`,
        added: 10 * (i + 1),
        removed: i,
      })),
      commitLabel: 'Commit the changes',
      closedLabel: 'Committed',
      addedText: 'Added',
      removedText: 'Removed',
    },
  },
});

export type ReviewPanelProps = PropsOf<typeof reviewPanel>;

export const reviewPanelEvents = ['showFile', 'commit'] as const;

const repeated = (names: readonly string[]): string[] => [
  ...new Set(names.filter((name, i) => names.indexOf(name) !== i)),
];

export const reviewPanelProblems = problemsOf(reviewPanel.props, (props) => {
  const names = props.files.map((entry) => entry.file);
  const problems = [
    ...emptyText(props, ['task', 'commitLabel', 'closedLabel', 'addedText', 'removedText']),
    ...props.files.flatMap((entry, i) => [
      ...emptyText(entry, ['file'], `files[${i}].`),
      ...countProblems(entry, ['added', 'removed'], `files[${i}].`),
    ]),
  ];
  if (props.currentFile !== undefined && !names.includes(props.currentFile)) {
    problems.push(`currentFile: ${props.currentFile} is not in files`);
  }
  return [...problems, ...repeated(names).map((name) => `files: ${name} shows more than once`)];
});
