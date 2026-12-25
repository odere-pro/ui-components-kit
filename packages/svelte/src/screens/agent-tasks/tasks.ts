import type {
  AgentStateName,
  InlineDiffProps,
  ProgressLogProps,
} from '@odere-pro/ui-components-kit-core';

export const phases = {
  question: { state: 'waiting-for-input', open: 'Answer the question' },
  ready: { state: 'waiting-for-input', open: 'Open the review' },
  working: { state: 'working', open: 'See the steps' },
  error: { state: 'error', open: 'See the error' },
  done: { state: 'done', open: 'Open the review' },
} as const satisfies Record<string, { state: AgentStateName; open: string }>;

export type Phase = keyof typeof phases;

type Hunk = InlineDiffProps['hunks'][number];
export type ChangedFile = { file: string; added: number; removed: number; hunks: Hunk[] };

export type Step = {
  title: string;
  tool: string;
  input: string;
  seconds: number;
  output?: string;
};

export type Task = {
  id: string;
  title: string;
  agent: string;
  branch: string;
  age: string;
  phases: [Phase, ...Phase[]];
  files: ChangedFile[];
  steps: Step[];
  last?: Partial<Record<Phase, Step>>;
};

const countOf = (hunks: Hunk[], change: string): number =>
  hunks.flatMap(({ lines }) => lines).filter((line) => line.change === change).length;

export const changed = (file: string, ...hunks: Hunk[]): ChangedFile => ({
  file,
  added: countOf(hunks, 'added'),
  removed: countOf(hunks, 'removed'),
  hunks,
});

export const sizeOf = (files: readonly ChangedFile[]) => ({
  added: files.reduce((sum, { added }) => sum + added, 0),
  removed: files.reduce((sum, { removed }) => sum + removed, 0),
});

export const inFiles = (count: number): string =>
  count === 1 ? 'in {count} file' : 'in {count} files';

export const stateOf = (phase: Phase): AgentStateName => phases[phase].state;

export const filterStates = ['', 'waiting-for-input', 'error', 'working', 'done'] as const;

export const countIn = (states: readonly AgentStateName[], filter: string): number =>
  filter === '' ? states.length : states.filter((state) => state === filter).length;

export type Placed = { task: Pick<Task, 'files'>; phase: Phase };

export const figuresOf = (placed: readonly Placed[]) => {
  const open = placed.filter(({ phase }) => phase !== 'done');
  const waiting = placed.filter(({ phase }) => stateOf(phase) === 'waiting-for-input');
  const files = open.flatMap(({ task }) => task.files);
  const { added, removed } = sizeOf(files);
  return [
    {
      name: 'Open tasks',
      value: String(open.length),
      base: `${String(placed.length - open.length)} done today`,
    },
    { name: 'Wait for you', value: String(waiting.length), base: 'A question or a review' },
    { name: 'Files changed', value: String(files.length), base: 'In the open tasks' },
    {
      name: 'Lines added',
      value: String(added),
      base: `${String(removed)} removed`,
    },
  ];
};

const twoDigits = (count: number): string => String(count).padStart(2, '0');

export const logSteps = (
  steps: readonly Step[],
  last?: { step: Step; state: AgentStateName },
): ProgressLogProps['steps'] =>
  [...steps, ...(last ? [last.step] : [])].map(
    ({ title, tool, input, seconds, output }, index) => ({
      id: `step-${String(index + 1)}`,
      title,
      state: last && index === steps.length ? last.state : 'done',
      ...(tool === 'ask' ? {} : { command: input }),
      duration: `${String(Math.floor(seconds / 60))}:${twoDigits(seconds % 60)}`,
      call: { tool, input, ...(output === undefined ? {} : { output }) },
    }),
  );

const counted = (count: number, one: string, more: string): string =>
  `{count} ${count === 1 ? one : more}`;

export const summaryOf = ({ steps, files }: Pick<Task, 'steps' | 'files'>) => {
  const filesRead = steps.filter(({ tool }) => tool === 'read_file').length;
  const commands = steps.length - filesRead;
  const seconds = steps.reduce((sum, step) => sum + step.seconds, 0);
  const minutes = Math.floor(seconds / 60);
  return {
    filesRead,
    filesChanged: files.length,
    commands,
    duration: `${minutes === 0 ? '' : `${String(minutes)} min `}${String(seconds % 60)} s`,
    texts: {
      filesRead: counted(filesRead, 'file read', 'files read'),
      filesChanged: counted(files.length, 'file changed', 'files changed'),
      commands: counted(commands, 'command', 'commands'),
    },
  };
};
