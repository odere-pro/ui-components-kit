import { defineContract, string, type PropsOf } from '../schema.ts';

export const provenanceBadge = defineContract({
  name: 'ProvenanceBadge',
  group: 'component',
  props: { label: string(), agent: string() },
  fixtures: {
    default: { label: 'Written by', agent: 'agent-2' },
    long: { label: 'Written by', agent: 'agent-for-the-weekly-report-of-the-north-store' },
  },
});

export type ProvenanceBadgeProps = PropsOf<typeof provenanceBadge>;
