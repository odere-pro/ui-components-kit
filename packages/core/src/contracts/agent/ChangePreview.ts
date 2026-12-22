import { defineContract, listOf, string, type PropsOf } from '../schema.ts';
import { diffChanges, diffLine } from './states.ts';

export const changePreview = defineContract({
  name: 'ChangePreview',
  group: 'component',
  props: {
    file: string(),
    lines: listOf(diffLine()),
    applyLabel: string(),
    discardLabel: string(),
  },
  fixtures: {
    default: {
      file: 'src/report.ts',
      lines: [
        { change: 'same', text: 'export function total(orders) {' },
        { change: 'removed', text: '  return orders.length;' },
        { change: 'added', text: '  return orders.filter(isOpen).length;' },
        { change: 'same', text: '}' },
      ],
      applyLabel: 'Apply',
      discardLabel: 'Discard',
    },
    long: {
      file: 'src/reports/weekly/stores/north/a-file-with-a-long-path-that-wraps.ts',
      lines: Array.from({ length: 12 }, (_, i) => ({
        change: diffChanges[i % 3] ?? 'same',
        text: `  const line${i + 1} = 'a long line of code that must wrap or scroll in a narrow panel';`,
      })),
      applyLabel: 'Apply the change',
      discardLabel: 'Discard the change',
    },
  },
});

export type ChangePreviewProps = PropsOf<typeof changePreview>;
