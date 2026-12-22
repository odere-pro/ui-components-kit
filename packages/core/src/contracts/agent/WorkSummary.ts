import {
  boolean,
  defineContract,
  number,
  optional,
  shape,
  string,
  type PropsOf,
} from '../schema.ts';
import { emptyText } from '../problems.ts';

const texts = {
  filesRead: '{count} files read',
  filesChanged: '{count} files changed',
  commands: '{count} commands',
};

const label = 'Steps';

export const workSummary = defineContract({
  name: 'WorkSummary',
  group: 'component',
  props: {
    filesRead: number(),
    filesChanged: number(),
    commands: number(),
    duration: string(),
    label: string(),
    open: optional(boolean()),
    texts: shape({ filesRead: string(), filesChanged: string(), commands: string() }),
  },
  fixtures: {
    default: { filesRead: 6, filesChanged: 2, commands: 3, duration: '1 min 20 s', label, texts },
    open: {
      filesRead: 6,
      filesChanged: 2,
      commands: 3,
      duration: '1 min 20 s',
      label,
      open: true,
      texts,
    },
    empty: { filesRead: 0, filesChanged: 0, commands: 0, duration: '2 s', label, texts },
    long: {
      filesRead: 1240,
      filesChanged: 318,
      commands: 96,
      duration: '1 h 12 min 5 s',
      label: 'Show the steps of the agent',
      texts: {
        filesRead: '{count} files that the agent read',
        filesChanged: '{count} files that the agent changed',
        commands: '{count} commands that the agent ran in the terminal',
      },
    },
  },
});

export type WorkSummaryProps = PropsOf<typeof workSummary>;

const countKeys = ['filesRead', 'filesChanged', 'commands'] as const;

export const workSummaryItems = (props: WorkSummaryProps): string[] => [
  ...countKeys.map((key) => props.texts[key].replaceAll('{count}', String(props[key]))),
  props.duration,
];

export const workSummaryProblems = (props: WorkSummaryProps): string[] => [
  ...emptyText(props, ['duration', 'label']),
  ...emptyText(props.texts, [...countKeys]).map((problem) => `texts.${problem}`),
  ...countKeys
    .filter((key) => !props.texts[key].includes('{count}'))
    .map((key) => `texts.${key}: the text has no {count}`),
  ...countKeys
    .filter((key) => !Number.isInteger(props[key]) || props[key] < 0)
    .map((key) => `${key}: the count is not a whole number of 0 or more`),
];
