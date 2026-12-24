import { defineContract, listOf, oneOf, shape, string, type PropsOf } from '../schema.ts';
import { problemsOf } from '../given.ts';
import { emptyText } from '../problems.ts';

export const legendKeys = [
  's1',
  's2',
  's3',
  's4',
  's5',
  's6',
  'context',
  'measured',
  'target',
] as const;

export const legend = defineContract({
  name: 'Legend',
  group: 'component',
  props: { items: listOf(shape({ key: oneOf(legendKeys), label: string() })) },
  fixtures: {
    default: {
      items: [
        { key: 's1', label: 'Fetch' },
        { key: 'measured', label: 'Measured' },
      ],
    },
    series: {
      items: [
        { key: 's1', label: 'Fetch' },
        { key: 's2', label: 'Render' },
        { key: 'measured', label: 'Measured' },
      ],
    },
    target: {
      items: [
        { key: 'measured', label: 'Value now' },
        { key: 'target', label: 'Target' },
      ],
    },
    long: {
      items: legendKeys.map((key, i) => ({
        key,
        label: `Entry ${i + 1} with a long label that wraps`,
      })),
    },
  },
});

export type LegendProps = PropsOf<typeof legend>;

export const legendProblems = problemsOf(legend.props, (props) => {
  if (props.items.length === 0) return ['items: the Legend has no key'];
  const seen = new Set<string>();
  return props.items.flatMap((item, i) => {
    const label = item.label.trim();
    if (label === '') return emptyText(item, ['label'], `items[${i}].`);
    if (seen.has(label)) return [`items[${i}].label: another key has the label "${label}"`];
    seen.add(label);
    return [];
  });
});
