import {
  defineContract,
  listOf,
  number,
  optional,
  shape,
  string,
  type PropsOf,
} from '../schema.ts';
import { emptyText, numberProblems } from '../problems.ts';

export const barChart = defineContract({
  name: 'BarChart',
  group: 'component',
  props: {
    title: string(),
    steps: listOf(shape({ label: string(), value: number() })),
    marked: optional(number()),
    measured: optional(number()),
    target: optional(number()),
    unit: optional(string()),
    texts: shape({
      budget: string(),
      marked: optional(string()),
      measured: optional(string()),
      target: optional(string()),
      measuredKey: optional(string()),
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
    marked: {
      title: 'Runs per day: Friday is the peak with 64 runs',
      steps: [
        { label: 'Mon', value: 42 },
        { label: 'Tue', value: 38 },
        { label: 'Wed', value: 51 },
        { label: 'Thu', value: 47 },
        { label: 'Fri', value: 64 },
        { label: 'Sat', value: 22 },
        { label: 'Sun', value: 18 },
      ],
      marked: 4,
      texts: { budget: 'Runs of the day', marked: 'peak' },
    },
  },
});

export type BarChartProps = PropsOf<typeof barChart>;

const markedProblems = ({ steps, marked, measured }: BarChartProps): string[] => {
  if (marked === undefined)
    return measured === undefined ? ['marked: the chart has no marked bar'] : [];
  if (measured !== undefined) return ['marked: the measured bar is the marked bar'];
  return Number.isInteger(marked) && marked >= 0 && marked < steps.length
    ? []
    : [`marked: no step has the index ${marked}`];
};

export const barChartProblems = (props: BarChartProps): string[] => {
  const { steps, measured, target } = props;
  if (steps.length === 0) return ['steps: the chart has no step'];
  const texts = {
    budget: props.texts.budget,
    ...(props.texts.marked === undefined ? {} : { marked: props.texts.marked }),
    ...(measured === undefined ? {} : { measured: props.texts.measured ?? '' }),
    ...(target === undefined
      ? {}
      : { target: props.texts.target ?? '', measuredKey: props.texts.measuredKey ?? '' }),
  };
  return [
    ...emptyText(props, ['title']),
    ...markedProblems(props),
    ...(target === undefined ? [] : numberProblems({ target }, ['target'])),
    ...(measured === undefined ? [] : numberProblems({ measured }, ['measured'])),
    ...steps.flatMap((step, i) => [
      ...emptyText(step, ['label'], `steps[${i}].`),
      ...numberProblems(step, ['value'], `steps[${i}].`),
    ]),
    ...emptyText(texts, ['budget', 'marked', 'measured', 'target', 'measuredKey'], 'texts.'),
  ];
};
