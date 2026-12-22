import { defineContract, number, optional, string, type PropsOf } from '../schema.ts';

export const section = defineContract({
  name: 'Section',
  group: 'layout',
  props: { id: string(), title: string(), level: optional(number()) },
  fixtures: {
    default: { id: 'install', title: 'Install' },
    long: {
      id: 'long-install',
      title: 'Install the tools, the data and the checks before the first build',
    },
    inDocLayout: { id: 'run', title: 'Run', level: 3 },
  },
});

export type SectionProps = PropsOf<typeof section>;

export const sectionLevels = [2, 3] as const;

export const sectionProblems = (props: SectionProps): string[] => {
  const problems: string[] = [];
  if (props.id.trim() === '') problems.push('id: the link target is empty');
  if (props.title.trim() === '') problems.push('title: the title is empty');
  if (props.level !== undefined && !(sectionLevels as readonly number[]).includes(props.level))
    problems.push(`level: a Section title is an h2 or an h3, not an h${String(props.level)}`);
  return problems;
};
