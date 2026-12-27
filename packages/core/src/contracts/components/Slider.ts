import { defineContract, number, optional, string, type PropsOf } from '../schema.ts';
import { problemsOf } from '../given.ts';
import { filledProps, formControlProblems, formControlProps } from '../form-control.ts';

const { label, name, help, disabled } = formControlProps;
const PLACE = '{value}';
const NEAR = 1e-6;

export const sliderLimits = { min: 0, max: 100, step: 1 } as const;

export const slider = defineContract({
  name: 'Slider',
  group: 'component',
  props: {
    label,
    name,
    value: number(),
    min: optional(number()),
    max: optional(number()),
    step: optional(number()),
    valueLabel: optional(string()),
    help,
    disabled,
    ...filledProps,
  },
  fixtures: {
    default: {
      label: 'Agents at the same time',
      name: 'agents',
      value: 4,
      min: 1,
      max: 8,
      help: '1 to 8',
    },
    valueLabel: {
      label: 'Orders to check',
      name: 'share',
      value: 25,
      step: 5,
      valueLabel: '{value}% of the orders',
    },
    step: { label: 'Weight of the price', name: 'weight', value: 0.3, max: 1, step: 0.1 },
    disabled: { label: 'Agents at the same time', name: 'agents', value: 60, disabled: true },
    filled: {
      label: 'Space in the van',
      name: 'space',
      value: 45,
      step: 5,
      valueLabel: '{value}% of the van',
      filledLabel: 'Filled by agent-2',
      help: 'The rest of the van stays free for returns.',
    },
    long: {
      label: 'The share of the late orders that the weekly report shows for each store',
      name: 'share',
      value: 100,
      valueLabel: '{value}% of the late orders of the country',
      help: 'The report shows the orders that wait the longest first, and leaves the others out.',
    },
  },
});

export type SliderProps = PropsOf<typeof slider>;

export const sliderText = (value: number | string, valueLabel = PLACE): string =>
  valueLabel.replace(PLACE, () => String(value));

const isOnStep = (value: number, min: number, step: number): boolean => {
  const steps = (value - min) / step;
  return Math.abs(steps - Math.round(steps)) < NEAR;
};

export const sliderProblems = problemsOf(slider.props, (props) => {
  const { value, valueLabel } = props;
  const { min, max, step } = { ...sliderLimits, ...props };
  const problems = formControlProblems(props);
  if (valueLabel !== undefined && !valueLabel.includes(PLACE))
    problems.push(`valueLabel: the text has no ${PLACE} for the number`);
  const endless = Object.entries({ value, min, max, step }).filter(
    ([, amount]) => !Number.isFinite(amount),
  );
  if (endless.length > 0)
    return [...problems, ...endless.map(([key, amount]) => `${key}: ${amount} has no end`)];
  if (min >= max) return [...problems, `max: ${max} is not more than the min ${min}`];
  if (step <= 0) return [...problems, `step: ${step} is not a number above 0`];
  if (value < min || value > max) problems.push(`value: ${value} is not from ${min} to ${max}`);
  else if (!isOnStep(value, min, step))
    problems.push(`value: ${value} is not on a step of ${step} from ${min}`);
  return problems;
});
