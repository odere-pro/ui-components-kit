export * from './states.ts';
export * from './AgentAura.ts';
export * from './AgentLabel.ts';
export * from './AgentLine.ts';
export * from './AgentState.ts';
export * from './ChangePreview.ts';
export * from './ProgressLog.ts';
export * from './WorkSummary.ts';
export * from './InlineDiff.ts';
export * from './ReviewPanel.ts';
export * from './TaskCard.ts';
export * from './ProvenanceBadge.ts';
export * from './ToolCallCard.ts';

import { agentAura } from './AgentAura.ts';
import { agentLabel } from './AgentLabel.ts';
import { agentLine } from './AgentLine.ts';
import { agentStateContract } from './AgentState.ts';
import { changePreview } from './ChangePreview.ts';
import { progressLog } from './ProgressLog.ts';
import { workSummary } from './WorkSummary.ts';
import { inlineDiff } from './InlineDiff.ts';
import { reviewPanel } from './ReviewPanel.ts';
import { taskCard } from './TaskCard.ts';
import { provenanceBadge } from './ProvenanceBadge.ts';
import { toolCallCard } from './ToolCallCard.ts';

export const agentParts = [
  agentAura,
  agentLabel,
  agentLine,
  agentStateContract,
  changePreview,
  progressLog,
  workSummary,
  inlineDiff,
  reviewPanel,
  taskCard,
  provenanceBadge,
  toolCallCard,
] as const;
