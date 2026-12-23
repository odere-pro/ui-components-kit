import {
  defineContract,
  listOf,
  mayBeEmpty,
  oneOf,
  optional,
  shape,
  string,
  type GivenOf,
  type PropsOf,
} from '../schema.ts';
import { problemsOf } from '../given.ts';
import { emptyText } from '../problems.ts';
import { decisions } from './InlineDiff.ts';
import { diffChanges, diffLine, stateLabels } from './states.ts';

const agentLine = {
  label: 'Agent',
  stateLabels: {
    'waiting-for-input': stateLabels['waiting-for-input'],
    done: stateLabels.done,
  },
  time: '12.4 s',
};

const words = {
  agentLine,
  acceptedText: 'Applied',
  rejectedText: 'Discarded',
  removedText: 'Removed',
  addedText: 'Added',
};

export const changePreview = defineContract({
  name: 'ChangePreview',
  group: 'component',
  props: {
    agentLine: optional(
      shape({
        label: string(),
        stateLabels: shape({ 'waiting-for-input': string(), done: string() }),
        time: optional(string()),
      }),
    ),
    title: string(),
    file: optional(string()),
    lines: mayBeEmpty(listOf(diffLine()), 'a change with no line'),
    applyLabel: string(),
    discardLabel: string(),
    decision: optional(oneOf(decisions)),
    acceptedText: string(),
    rejectedText: string(),
    removedText: string(),
    addedText: string(),
  },
  fixtures: {
    default: {
      title: 'Count only the open orders',
      file: 'src/report.ts',
      lines: [
        { change: 'same', text: 'export function total(orders) {' },
        { change: 'removed', text: '  return orders.length;' },
        { change: 'added', text: '  return orders.filter(isOpen).length;' },
        { change: 'same', text: '}' },
      ],
      applyLabel: 'Apply',
      discardLabel: 'Discard',
      ...words,
    },
    long: {
      title: 'Count only the open orders of each store and write the totals into the weekly report',
      file: 'src/reports/weekly/stores/north/a-file-with-a-long-path-that-wraps.ts',
      lines: Array.from({ length: 12 }, (_, i) => ({
        change: diffChanges[i % 3] ?? 'same',
        text: `  const line${i + 1} = 'a long line of code that must wrap or scroll in a narrow panel';`,
      })),
      applyLabel: 'Apply the change',
      discardLabel: 'Discard the change',
      ...words,
    },
    accepted: {
      title: 'Count only the open orders',
      file: 'src/report.ts',
      lines: [
        { change: 'removed', text: '  return orders.length;' },
        { change: 'added', text: '  return orders.filter(isOpen).length;' },
      ],
      applyLabel: 'Apply',
      discardLabel: 'Discard',
      decision: 'accepted',
      ...words,
    },
    rejected: {
      title: 'Count only the open orders',
      file: 'src/report.ts',
      lines: [
        { change: 'removed', text: '  return orders.length;' },
        { change: 'added', text: '  return orders.filter(isOpen).length;' },
      ],
      applyLabel: 'Apply',
      discardLabel: 'Discard',
      decision: 'rejected',
      ...words,
    },
    colours: {
      title: 'Give the seal its own hue',
      file: 'src/tokens.css',
      lines: [
        { change: 'same', text: ':root {' },
        { change: 'same', text: '  --page: #F5F4F0;' },
        { change: 'removed', text: '  --seal: #C23B22;' },
        { change: 'added', text: '  --seal: #BD4D00;' },
        { change: 'removed', text: '  --quiet: rgba(13, 13, 13, 0.07);' },
        { change: 'added', text: '  --quiet: rgb(13 13 13 / 11%);' },
        { change: 'same', text: '  --paper: #FFFFFF; /* see #123 */' },
        { change: 'same', text: '}' },
      ],
      applyLabel: 'Apply',
      discardLabel: 'Discard',
      ...words,
    },
  },
});

export type ChangePreviewProps = PropsOf<typeof changePreview>;

export const changePreviewEvents = ['apply', 'discard'] as const;

export const changePreviewState = (
  decision: ChangePreviewProps['decision'],
): 'waiting-for-input' | 'done' =>
  decision === undefined || decision === null ? 'waiting-for-input' : 'done';

const agentLineTexts = (line: GivenOf<typeof changePreview>['agentLine']): string[] =>
  line === undefined
    ? []
    : [
        ...emptyText(line, ['label'], 'agentLine.'),
        ...emptyText(line.stateLabels, ['waiting-for-input', 'done'], 'agentLine.stateLabels.'),
      ];

export const changePreviewProblems = problemsOf(changePreview.props, (props) => [
  ...agentLineTexts(props.agentLine),
  ...emptyText(props, [
    'title',
    'applyLabel',
    'discardLabel',
    'acceptedText',
    'rejectedText',
    'removedText',
    'addedText',
  ]),
]);
