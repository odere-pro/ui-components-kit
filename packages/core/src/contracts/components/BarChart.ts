import { defineContract, listOf, number, shape, string, type PropsOf } from '../schema.ts';
import { emptyText, numberProblems } from '../problems.ts';

export const barChart = defineContract({
  name: 'BarChart',
  group: 'component',
  props: {
    title: string(),
    steps: listOf(shape({ label: string(), value: number() })),
    target: number(),
    measured: number(),
    unit: string(),
    texts: shape({
      budget: string(),
      measured: string(),
      target: string(),
      measuredKey: string(),
    }),
  },
  fixtures: {
    default: {
      title: 'Load time of each step against the target',
      steps: [
        { label: 'Fetch', value: 0.4 },
        { label: 'Render', value: 1.1 },
      ],
      target: 2,
      measured: 1.6,
      unit: 's',
      texts: {
        budget: 'Budget of each step',
        measured: 'Render, measured',
        target: 'Target',
        measuredKey: 'Measured',
      },
    },
    overTarget: {
      title: 'Load time over the target',
      steps: [
        { label: 'Fetch', value: 1.2 },
        { label: 'Render', value: 2.3 },
      ],
      target: 3,
      measured: 3.8,
      unit: 's',
      texts: {
        budget: 'Budget of each step',
        measured: 'Render, measured over the target',
        target: 'Target',
        measuredKey: 'Measured',
      },
    },
    long: {
      title: 'Load time of each step of a long page against the target time of the page',
      steps: Array.from({ length: 6 }, (_, i) => ({
        label: `Step ${i + 1} with a long label that wraps`,
        value: 0.3 * (i + 1),
      })),
      target: 7,
      measured: 6.1,
      unit: 's',
      texts: {
        budget: 'Budget of each step of the page',
        measured: 'Last step, measured',
        target: 'Target time of the full page',
        measuredKey: 'Measured time',
      },
    },
  },
});

export type BarChartProps = PropsOf<typeof barChart>;

export const barChartProblems = (props: BarChartProps): string[] => {
  if (props.steps.length === 0) return ['steps: the chart has no step'];
  return [
    ...emptyText(props, ['title']),
    ...numberProblems(props, ['target', 'measured']),
    ...props.steps.flatMap((step, i) => [
      ...emptyText(step, ['label'], `steps[${i}].`),
      ...numberProblems(step, ['value'], `steps[${i}].`),
    ]),
  ];
};
