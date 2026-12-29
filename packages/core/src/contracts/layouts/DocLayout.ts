import { boolean, defineContract, optional, string, type PropsOf } from '../schema.ts';
import { problemsOf } from '../given.ts';
import { emptyText } from '../problems.ts';

export const docLayout = defineContract({
  name: 'DocLayout',
  group: 'layout',
  props: {
    title: string(),
    leftLabel: string(),
    rightLabel: optional(string()),
    kicker: optional(string()),
    skipLabel: optional(string()),
    sideControls: optional(boolean()),
    rightWideOnly: optional(boolean()),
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
    leftOnly: { title: 'A guide', kicker: 'Guides', leftLabel: 'Guides' },
    skipLink: {
      title: 'A guide',
      kicker: 'Guides',
      leftLabel: 'Guides',
      rightLabel: 'On this page',
      skipLabel: 'Skip to the content',
    },
    sideControls: {
      title: 'A guide',
      kicker: 'Guides',
      leftLabel: 'Guides',
      rightLabel: 'On this page',
      sideControls: true,
    },
    rightWideOnly: {
      title: 'A guide',
      kicker: 'Guides',
      leftLabel: 'Guides',
      rightLabel: 'On this page',
      rightWideOnly: true,
    },
  },
});

export type DocLayoutProps = PropsOf<typeof docLayout>;

export const docLayoutProblems = problemsOf(docLayout.props, (props) =>
  emptyText(props, ['title', 'leftLabel']),
);
