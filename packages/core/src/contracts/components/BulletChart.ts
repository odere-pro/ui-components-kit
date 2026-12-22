import { defineContract, listOf, number, shape, string, type PropsOf } from '../schema.ts';

const texts = {
  scale: 'Scale 0 to',
  value: 'Value now',
  valueKey: 'Value now',
  targetKey: 'Target',
};

export const bulletChart = defineContract({
  name: 'BulletChart',
  group: 'component',
  props: {
    title: string(),
    rows: listOf(shape({ label: string(), value: number(), target: number(), unit: string() })),
    texts: shape({ scale: string(), value: string(), valueKey: string(), targetKey: string() }),
  },
  fixtures: {
    default: {
      title: 'Page weight against the budget',
      rows: [{ label: 'Page weight', value: 340, target: 500, unit: 'KB' }],
      texts,
    },
    overTarget: {
      title: 'Page weight and requests against the budget',
      rows: [
        { label: 'Page weight', value: 340, target: 500, unit: 'KB' },
        { label: 'Requests', value: 48, target: 40, unit: 'requests' },
      ],
      texts,
    },
    long: {
      title: 'Many rows with long labels against their budgets',
      rows: Array.from({ length: 8 }, (_, i) => ({
        label: `Measure ${i + 1} with a long label that must wrap`,
        value: 35 * (i + 1),
        target: 220,
        unit: 'KB',
      })),
      texts,
    },
  },
});

export type BulletChartProps = PropsOf<typeof bulletChart>;
