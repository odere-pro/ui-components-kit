import { defineContract, type PropsOf } from '../schema.ts';

export const divider = defineContract({
  name: 'Divider',
  group: 'component',
  props: {},
  fixtures: { default: {} },
});

export type DividerProps = PropsOf<typeof divider>;
