import { defineContract, number, optional, string, type PropsOf } from '../schema.ts';

export const part = defineContract({
  name: 'Part',
  group: 'layout',
  props: {
    id: string(),
    number: string(),
    kicker: string(),
    title: string(),
    lead: optional(string()),
    level: optional(number()),
  },
  fixtures: {
    default: {
      id: 'start',
      number: '1',
      kicker: 'Part 1',
      title: 'Start',
      lead: 'What the part shows.',
    },
    noLead: { id: 'use', number: '2', kicker: 'Part 2', title: 'Use it' },
    long: {
      id: 'long-start',
      number: '12',
      kicker: 'Part 12 of the reference',
      title: 'A part with a long title that must wrap onto more than one line',
      lead: 'One long sentence that tells the reader what the part shows and why each section is important.',
    },
    inDocLayout: {
      id: 'set-up',
      number: '3',
      kicker: 'Part 3',
      title: 'Set up',
      lead: 'What the part sets up.',
      level: 2,
    },
  },
});

export type PartProps = PropsOf<typeof part>;

export const partLevels = [1, 2] as const;

export const partProblems = (props: PartProps): string[] => {
  const problems: string[] = [];
  if (props.id.trim() === '') problems.push('id: the link target is empty');
  if (props.title.trim() === '') problems.push('title: the title is empty');
  if (props.level !== undefined && !(partLevels as readonly number[]).includes(props.level))
    problems.push(`level: a Part title is an h1 or an h2, not an h${String(props.level)}`);
  return problems;
};
