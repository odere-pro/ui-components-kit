import { defineContract, listOf, number, shape, string, type PropsOf } from '../schema.ts';
import { problemsOf } from '../given.ts';
import { emptyText, finiteProblems } from '../problems.ts';

const days = Array.from({ length: 7 }, (_, i) => `${i + 8} December`);
const texts = { current: 'today', time: 'Day', value: 'Latency' };

const latency = (values: readonly number[]) => ({
  title: 'Median latency, ms',
  unit: 'ms',
  points: days.map((label, i) => ({ label, value: values[i] ?? 0 })),
  texts,
});

export const lineChart = defineContract({
  name: 'LineChart',
  group: 'component',
  props: {
    title: string(),
    points: listOf(shape({ label: string(), value: number() })),
    unit: string(),
    texts: shape({ current: string(), time: string(), value: string() }),
  },
  fixtures: {
    default: latency([22, 19, 24, 21, 28, 26, 34]),
    down: latency([34, 30, 31, 25, 24, 20, 15]),
    sameValues: latency([20, 20, 20, 20, 20, 20, 20]),
    twoPoints: {
      title: 'Open orders',
      unit: 'orders',
      points: [
        { label: 'Monday', value: 12 },
        { label: 'Tuesday', value: 9 },
      ],
      texts: { current: 'now', time: 'Day', value: 'Orders' },
    },
  },
});

export type LineChartProps = PropsOf<typeof lineChart>;

export const lineChartProblems = problemsOf(lineChart.props, (props) => {
  const { points, texts: words } = props;
  return [
    ...emptyText(props, ['title', 'unit']),
    ...(points.length < 2 ? ['points: the line needs 2 points or more'] : []),
    ...points.flatMap((point, i) => [
      ...emptyText(point, ['label'], `points[${i}].`),
      ...finiteProblems(point, ['value'], `points[${i}].`),
    ]),
    ...emptyText(words, ['current', 'time', 'value'], 'texts.'),
  ];
});
