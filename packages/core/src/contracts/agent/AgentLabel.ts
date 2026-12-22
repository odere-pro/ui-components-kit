import { defineContract, string, type PropsOf } from '../schema.ts';

export const agentLabel = defineContract({
  name: 'AgentLabel',
  group: 'component',
  props: { agent: string(), label: string() },
  fixtures: {
    default: { agent: 'agent-2', label: 'Agent' },
    long: { agent: 'agent-for-the-weekly-report-of-the-north-store', label: 'Agent' },
  },
});

export type AgentLabelProps = PropsOf<typeof agentLabel>;
