import { defineContract, string, type PropsOf } from '../schema.ts';

export const section = defineContract({
  name: 'Section',
  group: 'layout',
  props: { id: string(), title: string() },
  fixtures: {
    default: { id: 'install', title: 'Install' },
    long: {
      id: 'long-install',
      title: 'Install the tools, the data and the checks before the first build',
    },
  },
});

export type SectionProps = PropsOf<typeof section>;
