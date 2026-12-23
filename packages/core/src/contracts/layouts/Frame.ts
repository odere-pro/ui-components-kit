import { defineContract, optional, string, type PropsOf } from '../schema.ts';
import { emptyText } from '../problems.ts';

export const frame = defineContract({
  name: 'Frame',
  group: 'layout',
  props: {
    leftLabel: string(),
    rightLabel: optional(string()),
    skipLabel: optional(string()),
  },
  fixtures: {
    default: { leftLabel: 'Site', rightLabel: 'On this page' },
    leftOnly: { leftLabel: 'Site' },
    long: {
      leftLabel: 'All the pages of the full site',
      rightLabel: 'All the sections on this page',
    },
    skipLink: { leftLabel: 'Site', rightLabel: 'On this page', skipLabel: 'Skip to the content' },
  },
});

export type FrameProps = PropsOf<typeof frame>;

export const frameProblems = (props: FrameProps, hasRightSlot = false): string[] => [
  ...emptyText(props, ['leftLabel', 'rightLabel', 'skipLabel']),
  ...(hasRightSlot && props.rightLabel === undefined
    ? ['rightLabel: a right slot with content needs a name']
    : []),
];
