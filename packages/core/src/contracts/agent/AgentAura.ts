import { boolean, defineContract, optional, string, type PropsOf } from '../schema.ts';
import { problemsOf } from '../given.ts';
import { emptyText } from '../problems.ts';

const stateLabel = 'agent-2 is writing a summary';

export const agentAura = defineContract({
  name: 'AgentAura',
  group: 'component',
  props: {
    stateLabel: string(),
    working: optional(boolean()),
  },
  fixtures: {
    default: { stateLabel },
    working: { stateLabel, working: true },
  },
});

export type AgentAuraProps = PropsOf<typeof agentAura>;

export const agentAuraProblems = problemsOf(agentAura.props, (props) =>
  emptyText(props, ['stateLabel']),
);
