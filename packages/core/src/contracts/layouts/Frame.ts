import { boolean, defineContract, optional, string, type PropsOf } from '../schema.ts';
import { problemsOf } from '../given.ts';
import { emptyText } from '../problems.ts';

export const frame = defineContract({
  name: 'Frame',
  group: 'layout',
  props: {
    leftLabel: string(),
    rightLabel: optional(string()),
    skipLabel: optional(string()),
    sideControls: optional(boolean()),
    rightWideOnly: optional(boolean()),
  },
  fixtures: {
    default: { leftLabel: 'Site', rightLabel: 'On this page' },
    leftOnly: { leftLabel: 'Site' },
    long: {
      leftLabel: 'All the pages of the full site',
      rightLabel: 'All the sections on this page',
    },
    skipLink: { leftLabel: 'Site', rightLabel: 'On this page', skipLabel: 'Skip to the content' },
    sideControls: { leftLabel: 'Site', rightLabel: 'On this page', sideControls: true },
    rightWideOnly: { leftLabel: 'Site', rightLabel: 'On this page', rightWideOnly: true },
  },
});

export type FrameProps = PropsOf<typeof frame>;

export const frameProblems = problemsOf(frame.props, (props, hasRight: boolean = false) => [
  ...emptyText(props, ['leftLabel']),
  ...(props.sideControls === true && hasRight && props.rightLabel === undefined
    ? ['rightLabel: the controls of the right slot have no name']
    : []),
]);
