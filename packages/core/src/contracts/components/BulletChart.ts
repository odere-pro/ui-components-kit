import {
  defineContract,
  listOf,
  number,
  optional,
  shape,
  string,
  type PropsOf,
} from '../schema.ts';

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
    marked: optional(number()),
    texts: shape({
      scale: string(),
      value: string(),
      valueKey: string(),
      targetKey: string(),
      marked: optional(string()),
    }),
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
    marked: {
      title: 'Page weight and requests against the budget',
      rows: [
        { label: 'Page weight', value: 340, target: 500, unit: 'KB' },
        { label: 'Requests', value: 48, target: 40, unit: 'requests' },
      ],
      marked: 1,
      texts: { ...texts, marked: 'Watch' },
    },
  },
});

export type BulletChartProps = PropsOf<typeof bulletChart>;

const negative = (name: string, value: number): string[] =>
  value < 0 ? [`${name}: the value is negative`] : [];

const empty = (name: string, text: string): string[] =>
  text.trim() === '' ? [`${name}: the ${name.split('.').pop() ?? name} is empty`] : [];

export const bulletChartProblems = (props: BulletChartProps): string[] => {
  if (props.rows.length === 0) return ['rows: the chart has no row'];
  const problems = [
    ...empty('title', props.title),
    ...props.rows.flatMap((row, i) => [
      ...empty(`rows[${i}].label`, row.label),
      ...negative(`rows[${i}].value`, row.value),
      ...negative(`rows[${i}].target`, row.target),
    ]),
  ];
  const { marked } = props;
  if (marked === undefined) return problems;
  if (!Number.isInteger(marked) || marked < 0 || marked >= props.rows.length)
    problems.push(`marked: no row has the index ${marked}`);
  if ((props.texts.marked ?? '').trim() === '')
    problems.push('texts.marked: the marked row needs its text');
  return problems;
};
