import { boolean, defineContract, optional, string, type PropsOf } from '../schema.ts';
import { emptyText } from '../problems.ts';
import { agentState, stateLabels } from './states.ts';

const call = { tool: 'Read file', input: 'src/example.ts', inputLabel: 'Input' };
const done = { ...call, output: '42 lines', outputLabel: 'Output' };

export const toolCallCard = defineContract({
  name: 'ToolCallCard',
  group: 'component',
  props: {
    tool: string(),
    state: agentState(),
    stateLabel: string(),
    input: string(),
    output: optional(string()),
    inputLabel: string(),
    outputLabel: optional(string()),
    outputIsCode: optional(boolean()),
  },
  fixtures: {
    default: { ...done, state: 'done', stateLabel: stateLabels.done },
    working: { ...call, state: 'working', stateLabel: stateLabels.working },
    waitingForInput: {
      ...call,
      state: 'waiting-for-input',
      stateLabel: stateLabels['waiting-for-input'],
    },
    error: {
      ...call,
      state: 'error',
      stateLabel: stateLabels.error,
      output: 'The file does not exist',
      outputLabel: 'Output',
    },
    done: { ...done, state: 'done', stateLabel: stateLabels.done },
    outputIsCode: {
      ...done,
      state: 'done',
      stateLabel: stateLabels.done,
      output: 'const total = 42;',
      outputIsCode: true,
    },
    long: {
      ...done,
      state: 'done',
      stateLabel: stateLabels.done,
      input: `src/${'example/'.repeat(14)}a.ts`,
      output: Array.from({ length: 10 }, (_, i) => `Line ${i + 1}`).join('\n'),
    },
  },
});

export type ToolCallCardProps = PropsOf<typeof toolCallCard>;

export const toolCallCardProblems = (props: ToolCallCardProps): string[] => {
  const problems = emptyText(props, ['tool', 'stateLabel', 'input', 'inputLabel']);
  const hasOutput = props.output !== undefined && props.output !== '';
  if (hasOutput && (props.outputLabel ?? '').trim() === '')
    problems.push('outputLabel: an output needs its label');
  return problems;
};
