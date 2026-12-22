import { defineContract, optional, string, type PropsOf } from '../schema.ts';

export const frame = defineContract({
  name: 'Frame',
  group: 'layout',
  props: { leftLabel: string(), rightLabel: string(), skipLabel: optional(string()) },
  fixtures: {
    default: { leftLabel: 'Site', rightLabel: 'On this page' },
    long: {
      leftLabel: 'All the pages of the full site',
      rightLabel: 'All the sections on this page',
    },
    skipLink: { leftLabel: 'Site', rightLabel: 'On this page', skipLabel: 'Skip to the content' },
  },
});

export type FrameProps = PropsOf<typeof frame>;

export const frameProblems = (props: FrameProps): string[] => {
  const problems: string[] = [];
  if (props.leftLabel.trim() === '') problems.push('leftLabel: the left slot has no name');
  if (props.rightLabel.trim() === '') problems.push('rightLabel: the right slot has no name');
  if (props.skipLabel?.trim() === '') problems.push('skipLabel: the skip link has no text');
  return problems;
};
