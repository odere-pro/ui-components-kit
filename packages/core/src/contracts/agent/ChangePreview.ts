import { defineContract, listOf, oneOf, optional, string, type PropsOf } from '../schema.ts';
import { decisions } from './InlineDiff.ts';
import { diffChanges, diffLine } from './states.ts';

const words = {
  acceptedText: 'Applied',
  rejectedText: 'Discarded',
  removedText: 'Removed',
  addedText: 'Added',
};

export const changePreview = defineContract({
  name: 'ChangePreview',
  group: 'component',
  props: {
    title: string(),
    file: string(),
    lines: listOf(diffLine()),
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
  },
});

export type ChangePreviewProps = PropsOf<typeof changePreview>;

export const changePreviewEvents = ['apply', 'discard'] as const;

export const changePreviewProblems = (props: ChangePreviewProps): string[] =>
  (
    [
      'title',
      'applyLabel',
      'discardLabel',
      'acceptedText',
      'rejectedText',
      'removedText',
      'addedText',
    ] as const
  )
    .filter((key) => props[key].trim() === '')
    .map((key) => `${key}: the text is empty`);
