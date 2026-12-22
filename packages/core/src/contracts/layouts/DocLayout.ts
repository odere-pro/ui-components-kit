import { defineContract, optional, string, type PropsOf } from '../schema.ts';

export const docLayout = defineContract({
  name: 'DocLayout',
  group: 'layout',
  props: {
    title: string(),
    leftLabel: string(),
    rightLabel: string(),
    kicker: optional(string()),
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
  },
});

export type DocLayoutProps = PropsOf<typeof docLayout>;
