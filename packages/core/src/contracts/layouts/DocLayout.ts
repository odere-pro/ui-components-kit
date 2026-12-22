import { defineContract, optional, string, type PropsOf } from '../schema.ts';

export const docLayout = defineContract({
  name: 'DocLayout',
  group: 'layout',
  props: {
    title: string(),
    leftLabel: string(),
    rightLabel: string(),
    kicker: optional(string()),
    skipLabel: optional(string()),
  },
  fixtures: {
    default: {
      title: 'A guide',
      kicker: 'Guides',
      leftLabel: 'Guides',
      rightLabel: 'On this page',
    },
    noKicker: { title: 'A guide', leftLabel: 'Guides', rightLabel: 'On this page' },
    long: {
      title: 'A guide with a long title that must wrap onto more than one line',
      kicker: 'The reference guides of the library',
      leftLabel: 'All the guides of the site',
      rightLabel: 'All the sections on this page',
    },
    skipLink: {
      title: 'A guide',
      kicker: 'Guides',
      leftLabel: 'Guides',
      rightLabel: 'On this page',
      skipLabel: 'Skip to the content',
    },
  },
});

export type DocLayoutProps = PropsOf<typeof docLayout>;

export const docLayoutProblems = (props: DocLayoutProps): string[] => {
  const problems: string[] = [];
  if (props.title.trim() === '') problems.push('title: the title is empty');
  if (props.leftLabel.trim() === '') problems.push('leftLabel: the left slot has no name');
  if (props.rightLabel.trim() === '') problems.push('rightLabel: the right slot has no name');
  if (props.skipLabel?.trim() === '') problems.push('skipLabel: the skip link has no text');
  return problems;
};
