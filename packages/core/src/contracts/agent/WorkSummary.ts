import {
  boolean,
  defineContract,
  number,
  optional,
  shape,
  string,
  type PropsOf,
} from '../schema.ts';
import { problemsOf } from '../given.ts';
import { countProblems, emptyText } from '../problems.ts';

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
    label: optional(string()),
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
    empty: { filesRead: 0, filesChanged: 0, commands: 0, duration: '2 s', texts },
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
  props.duration,
  ...countKeys.map((key) => props.texts[key].replaceAll('{count}', String(props[key]))),
];

export const workSummaryProblems = problemsOf(workSummary.props, (props) => [
  ...emptyText(props, ['duration']),
  ...emptyText(props.texts, countKeys, 'texts.'),
  ...countKeys
    .filter((key) => !props.texts[key].includes('{count}'))
    .map((key) => `texts.${key}: the text has no {count}`),
  ...countProblems(props, countKeys),
]);
