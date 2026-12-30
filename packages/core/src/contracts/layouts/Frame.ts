import { boolean, defineContract, optional, string, type PropsOf } from '../schema.ts';
import { problemsOf } from '../given.ts';
import { emptyText } from '../problems.ts';

export const frameEvents = ['changeSide'] as const;

const sides = { leftLabel: 'Site', rightLabel: 'On this page', sideControls: true };

export const frame = defineContract({
  name: 'Frame',
  group: 'layout',
  props: {
    leftLabel: string(),
    rightLabel: optional(string()),
    skipLabel: optional(string()),
    sideControls: optional(boolean()),
    rightWideOnly: optional(boolean()),
    leftRail: optional(boolean()),
    rightOverlay: optional(boolean()),
    bottomLabel: optional(string()),
    bottomClosed: optional(boolean()),
  },
  fixtures: {
    default: { leftLabel: 'Site', rightLabel: 'On this page' },
    leftOnly: { leftLabel: 'Site' },
    long: {
      leftLabel: 'All the pages of the full site',
      rightLabel: 'All the sections on this page',
    },
    skipLink: { leftLabel: 'Site', rightLabel: 'On this page', skipLabel: 'Skip to the content' },
    sideControls: sides,
    rightWideOnly: { leftLabel: 'Site', rightLabel: 'On this page', rightWideOnly: true },
    leftRail: { ...sides, leftRail: true },
    rightOverlay: { ...sides, rightOverlay: true },
    bottomLabel: { leftLabel: 'Site', bottomLabel: 'Log' },
    bottomClosed: { leftLabel: 'Site', bottomLabel: 'Log', bottomClosed: true },
  },
});

export type FrameProps = PropsOf<typeof frame>;

type Filled = { right?: boolean; bottom?: boolean };

const needsControls = ['leftRail', 'rightOverlay'] as const;

export const frameProblems = problemsOf(frame.props, (props, filled: boolean | Filled = false) => {
  const { right: hasRight = false, bottom: hasBottom = false } =
    typeof filled === 'boolean' ? { right: filled } : filled;
  return [
    ...emptyText(props, ['leftLabel']),
    ...needsControls
      .filter((name) => props[name] === true && props.sideControls !== true)
      .map((name) => `${name}: it needs sideControls, because a button opens the side`),
    ...(props.rightOverlay === true && props.rightWideOnly === true
      ? ['rightOverlay: a side with rightWideOnly does not open on a narrow screen']
      : []),
    ...(hasBottom && props.bottomLabel === undefined
      ? ['bottomLabel: the panel at the bottom has no name']
      : []),
    ...(props.sideControls === true && hasRight && props.rightLabel === undefined
      ? ['rightLabel: the controls of the right slot have no name']
      : []),
  ];
});
