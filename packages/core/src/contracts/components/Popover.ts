import { boolean, defineContract, optional, string, type PropsOf } from '../schema.ts';
import { problemsOf } from '../given.ts';
import { emptyText } from '../problems.ts';

export const popover = defineContract({
  name: 'Popover',
  group: 'component',
  iconLabels: ['label'],
  props: { label: string(), iconAlone: optional(boolean()) },
  fixtures: {
    default: { label: 'Name the run' },
    iconAlone: { label: 'Details of the run', iconAlone: true },
    long: { label: 'Show how the agent counts the orders of each store' },
  },
});

export type PopoverProps = PropsOf<typeof popover>;

export const popoverProblems = problemsOf(popover.props, (props) => emptyText(props, ['label']));
