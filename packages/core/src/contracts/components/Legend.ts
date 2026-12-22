import { defineContract, listOf, oneOf, shape, string, type PropsOf } from '../schema.ts';

export const legendKeys = ['s1', 's2', 's3', 's4', 's5', 's6', 'done', 'target'] as const;

export const legend = defineContract({
  name: 'Legend',
  group: 'component',
  props: { items: listOf(shape({ key: oneOf(legendKeys), label: string() })) },
  fixtures: {
    default: {
      items: [
        { key: 's1', label: 'Fetch' },
        { key: 'done', label: 'Measured' },
      ],
    },
    series: {
      items: [
        { key: 's1', label: 'Fetch' },
        { key: 's2', label: 'Render' },
        { key: 'done', label: 'Measured' },
      ],
    },
    target: {
      items: [
        { key: 'done', label: 'Value now' },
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
