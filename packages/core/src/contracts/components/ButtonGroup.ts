import { defineContract, string, type PropsOf } from '../schema.ts';
import { problemsOf } from '../given.ts';
import { emptyText } from '../problems.ts';

export const buttonGroup = defineContract({
  name: 'ButtonGroup',
  group: 'component',
  props: { label: string() },
  fixtures: {
    default: { label: 'Actions of the report' },
    pressed: { label: 'Columns of the table' },
  },
});

export type ButtonGroupProps = PropsOf<typeof buttonGroup>;

export const buttonGroupProblems = problemsOf(buttonGroup.props, (props) =>
  emptyText(props, ['label']),
);
