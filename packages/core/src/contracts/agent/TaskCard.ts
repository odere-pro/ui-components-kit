import {
  defineContract,
  number,
  optional,
  shape,
  string,
  type InferGiven,
  type PropsOf,
} from '../schema.ts';
import { problemsOf } from '../given.ts';
import { countProblems, emptyText } from '../problems.ts';
import { agentState, stateLabels } from './states.ts';

const base = {
  title: 'Count only the open orders',
  age: '4 min',
  branch: 'open-orders',
  added: 16,
  removed: 1,
  openLabel: 'Open the review',
  texts: {
    age: 'Age',
    branch: 'Branch',
    diffSize: 'Diff size',
    added: 'Added',
    removed: 'Removed',
    filesChanged: 'in {count} files',
  },
};

const card = { ...base, filesChanged: 2 };

const withAgent = { ...card, texts: { ...card.texts, agent: 'Agent' } };

export const taskCard = defineContract({
  name: 'TaskCard',
  group: 'component',
  props: {
    title: string(),
    state: agentState(),
    stateLabel: string(),
    age: string(),
    agent: optional(string()),
    branch: string(),
    added: number(),
    removed: number(),
    filesChanged: optional(number()),
    openLabel: string(),
    texts: shape({
      age: string(),
      agent: optional(string()),
      branch: string(),
      diffSize: string(),
      added: string(),
      removed: string(),
      filesChanged: optional(string()),
    }),
  },
  fixtures: {
    default: { ...card, state: 'working', stateLabel: stateLabels.working },
    working: { ...card, state: 'working', stateLabel: stateLabels.working },
    waitingForInput: {
      ...card,
      state: 'waiting-for-input',
      stateLabel: stateLabels['waiting-for-input'],
    },
    error: { ...card, state: 'error', stateLabel: stateLabels.error },
    done: { ...base, state: 'done', stateLabel: stateLabels.done },
    agent: {
      ...withAgent,
      agent: 'agent-2',
      state: 'waiting-for-input',
      stateLabel: stateLabels['waiting-for-input'],
    },
    longAgent: {
      ...withAgent,
      agent: 'the-agent-that-writes-the-weekly-report-of-each-store',
      state: 'working',
      stateLabel: stateLabels.working,
    },
    long: {
      ...card,
      title: 'Count only the open orders of each store and write the totals into the weekly report',
      branch: 'a-branch-with-a-long-name-for-the-weekly-report-of-each-store',
      added: 1240,
      removed: 318,
      filesChanged: 96,
      state: 'working',
      stateLabel: stateLabels.working,
    },
  },
});

export type TaskCardProps = PropsOf<typeof taskCard>;

export const taskCardEvents = ['review'] as const;

type Files = {
  filesChanged?: number | null | undefined;
  texts: Pick<TaskCardProps['texts'], 'filesChanged'>;
};

export const taskCardFiles = ({ filesChanged, texts }: Files): string | undefined =>
  typeof filesChanged !== 'number'
    ? undefined
    : texts.filesChanged?.replaceAll('{count}', String(filesChanged));

const filesProblems = ({ filesChanged, texts }: Files): string[] => {
  if (typeof filesChanged !== 'number') return [];
  return [
    ...countProblems({ filesChanged }, ['filesChanged']),
    ...((texts.filesChanged ?? '{count}').includes('{count}')
      ? []
      : ['texts.filesChanged: the text has no {count}']),
  ];
};

const agentProblems = ({ agent, texts }: InferGiven<typeof taskCard.props>): string[] =>
  agent !== undefined && texts.agent === undefined
    ? ['texts.agent: the name of an agent needs its hidden word']
    : [];

export const taskCardProblems = problemsOf(taskCard.props, (props) => [
  ...emptyText(props, ['title', 'stateLabel', 'age', 'branch', 'openLabel']),
  ...emptyText(props.texts, ['age', 'branch', 'diffSize', 'added', 'removed'], 'texts.'),
  ...countProblems(props, ['added', 'removed']),
  ...filesProblems(props),
  ...agentProblems(props),
]);
