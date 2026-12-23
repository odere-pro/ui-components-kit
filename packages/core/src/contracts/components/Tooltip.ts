import { defineContract, string, type PropsOf } from '../schema.ts';
import { problemsOf } from '../given.ts';
import { emptyText } from '../problems.ts';

export const tooltip = defineContract({
  name: 'Tooltip',
  group: 'component',
  props: { text: string() },
  fixtures: {
    default: { text: 'Copies the link of this run' },
    long: {
      text: 'Starts the run again with the same files and the same limit of time. The log of the first run stays.',
    },
  },
});

export type TooltipProps = PropsOf<typeof tooltip>;

export const tooltipProblems = problemsOf(tooltip.props, (props) => emptyText(props, ['text']));
