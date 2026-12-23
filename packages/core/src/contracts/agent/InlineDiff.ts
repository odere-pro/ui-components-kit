import {
  defineContract,
  listOf,
  number,
  oneOf,
  optional,
  shape,
  string,
  type PropsOf,
} from '../schema.ts';
import { problemsOf } from '../given.ts';
import { countProblems, emptyText } from '../problems.ts';
import { diffLine } from './states.ts';

export const decisions = ['accepted', 'rejected'] as const;

const texts = {
  accept: 'Accept',
  reject: 'Reject',
  acceptAll: 'Accept all',
  undo: 'Undo',
  accepted: 'Accepted',
  rejected: 'Rejected',
  allAccepted: 'All changes accepted',
  undone: 'Undone',
  removed: 'Removed',
  added: 'Added',
  count: '{reviewed} of {total} parts reviewed',
};

export const inlineDiffEvents = ['accept', 'reject', 'acceptAll', 'undo'] as const;

export const inlineDiff = defineContract({
  name: 'InlineDiff',
  group: 'component',
  props: {
    file: string(),
    hunks: listOf(
      shape({ id: string(), lines: listOf(diffLine()), decision: optional(oneOf(decisions)) }),
    ),
    reviewedBefore: optional(number()),
    texts: shape({
      accept: string(),
      reject: string(),
      acceptAll: string(),
      undo: string(),
      accepted: string(),
      rejected: string(),
      allAccepted: string(),
      undone: string(),
      removed: string(),
      added: string(),
      count: optional(string()),
    }),
  },
  fixtures: {
    default: {
      file: 'src/report.ts',
      hunks: [
        {
          id: 'h1',
          lines: [
            { change: 'removed', text: '  return orders.length;' },
            { change: 'added', text: '  return orders.filter(isOpen).length;' },
          ],
        },
      ],
      texts,
    },
    decided: {
      file: 'src/report.ts',
      hunks: [
        {
          id: 'h1',
          lines: [{ change: 'added', text: 'import { isOpen } from "./orders";' }],
          decision: 'accepted',
        },
        {
          id: 'h2',
          lines: [{ change: 'removed', text: 'const limit = 10;' }],
          decision: 'rejected',
        },
      ],
      texts,
    },
    reviewedBefore: {
      file: 'README.md:14',
      hunks: [
        {
          id: 'h3',
          lines: [
            { change: 'same', text: '## Write a spec' },
            { change: 'removed', text: 'See docs/write-a-spec.md.' },
            { change: 'added', text: 'See guides/write-a-spec.md.' },
          ],
        },
      ],
      reviewedBefore: 2,
      texts,
    },
    long: {
      file: 'src/reports/weekly/stores/north/a-file-with-a-long-path-that-wraps.ts',
      hunks: Array.from({ length: 6 }, (_, i) => ({
        id: `h${i + 1}`,
        lines: [
          {
            change: 'removed' as const,
            text: `  const old${i} = 'a long line of code that must wrap';`,
          },
          {
            change: 'added' as const,
            text: `  const new${i} = 'a long line of code that must wrap';`,
          },
        ],
      })),
      texts,
    },
    colours: {
      file: 'src/tokens.css',
      hunks: [
        {
          id: 'h1',
          lines: [
            { change: 'same', text: '  --page: #F5F4F0;' },
            { change: 'removed', text: '  --seal: #C23B22;' },
            { change: 'added', text: '  --seal: #BD4D00;' },
          ],
        },
        {
          id: 'h2',
          lines: [
            { change: 'removed', text: '  --quiet: rgba(13, 13, 13, 0.07);' },
            { change: 'added', text: '  --quiet: rgb(13 13 13 / 11%);' },
            { change: 'same', text: '  --paper: #FFFFFF; /* see #123 */' },
          ],
        },
      ],
      texts,
    },
  },
});

export type InlineDiffProps = PropsOf<typeof inlineDiff>;

type TextKey = Exclude<keyof typeof texts, 'count'>;

const textKeys = Object.keys(texts).filter((key): key is TextKey => key !== 'count');

export const inlineDiffProblems = problemsOf(inlineDiff.props, (props) => {
  const problems = emptyText(props, ['file']);
  if (props.hunks.length === 0) problems.push('hunks: the list is empty');
  const ids = props.hunks.map((hunk) => hunk.id);
  const twice = new Set(ids.filter((id, index) => ids.indexOf(id) !== index));
  for (const id of twice) problems.push(`hunks: the id ${id} is not unique`);
  problems.push(...emptyText(props.texts, textKeys, 'texts.'));
  const { count } = props.texts;
  if (count !== undefined)
    for (const place of ['{reviewed}', '{total}'])
      if (!count.includes(place)) problems.push(`texts.count: the text has no ${place}`);
  const { reviewedBefore = 0 } = props;
  return [...problems, ...countProblems({ reviewedBefore }, ['reviewedBefore'])];
});
