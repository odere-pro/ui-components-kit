import {
  boolean,
  defineContract,
  mayBeEmpty,
  number,
  optional,
  string,
  type PropsOf,
} from '../schema.ts';
import { problemsOf } from '../given.ts';
import { elementIdProblems, emptyText } from '../problems.ts';

export const part = defineContract({
  name: 'Part',
  group: 'layout',
  props: {
    id: string(),
    number: string(),
    kicker: mayBeEmpty(string(), 'a Part with no Kicker'),
    title: string(),
    lead: optional(string()),
    showNumber: optional(boolean()),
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
    showNumber: { id: 'start', number: '1', kicker: '', title: 'Start', showNumber: true },
  },
});

export type PartProps = PropsOf<typeof part>;

export const partLevels = [1, 2] as const;

export const partProblems = problemsOf(part.props, (props) => {
  const problems = [...elementIdProblems('id', props.id), ...emptyText(props, ['title'])];
  if (props.level !== undefined && !(partLevels as readonly number[]).includes(props.level))
    problems.push(`level: a Part title is an h1 or an h2, not an h${String(props.level)}`);
  return problems;
});
