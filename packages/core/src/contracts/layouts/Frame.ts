import { defineContract, string, type PropsOf } from '../schema.ts';

export const frame = defineContract({
  name: 'Frame',
  group: 'layout',
  props: { leftLabel: string(), rightLabel: string() },
  fixtures: {
    default: { leftLabel: 'Site', rightLabel: 'On this page' },
    long: {
      leftLabel: 'All the pages of the full site',
      rightLabel: 'All the sections on this page',
    },
  },
});

export type FrameProps = PropsOf<typeof frame>;
