import { defineContract, number, optional, string, type PropsOf } from '../schema.ts';
import { problemsOf } from '../given.ts';
import { elementIdProblems, emptyText } from '../problems.ts';

export const section = defineContract({
  name: 'Section',
  group: 'layout',
  props: {
    id: string(),
    title: string(),
    level: optional(number()),
    number: optional(string()),
    linkLabel: optional(string()),
  },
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

export const headingLink = (id: string, name: string) =>
  ({ href: `#${id}`, label: '#', 'aria-label': name, 'data-part': 'heading-link' }) as const;

export const sectionLevels = [2, 3] as const;

export const sectionProblems = problemsOf(section.props, (props) => {
  const problems = [...elementIdProblems('id', props.id), ...emptyText(props, ['title'])];
  if (props.level !== undefined && !(sectionLevels as readonly number[]).includes(props.level))
    problems.push(`level: a Section title is an h2 or an h3, not an h${String(props.level)}`);
  return problems;
});
