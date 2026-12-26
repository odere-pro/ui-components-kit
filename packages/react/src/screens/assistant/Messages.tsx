import ChatBubble from '../../components/ChatBubble/ChatBubble.tsx';
import ProgressLog from '../../components/ProgressLog/ProgressLog.tsx';
import ToolCallCard from '../../components/ToolCallCard/ToolCallCard.tsx';
import WorkSummary from '../../components/WorkSummary/WorkSummary.tsx';
import AgentMessage from './AgentMessage.tsx';
import {
  callLabels,
  firstQuestion,
  lateAnswer,
  secondQuestion,
  stateLabels,
  steps,
  stockAnswer,
  stockCall,
} from './data.ts';

const counts = {
  filesRead: '{count} files read',
  filesChanged: '{count} files changed',
  commands: '{count} command',
};

export default function Messages() {
  return (
    <ol role="list">
      <li>
        <ChatBubble author="You">
          <p>{firstQuestion}</p>
        </ChatBubble>
      </li>
      <AgentMessage text={lateAnswer}>
        <div>
          <WorkSummary
            filesRead={2}
            filesChanged={0}
            commands={1}
            duration="6 s"
            label="Steps"
            texts={counts}
          />
          <ProgressLog
            label={`${String(steps.length)} steps`}
            state="done"
            steps={steps}
            stateLabels={stateLabels}
            callLabels={callLabels}
          />
        </div>
      </AgentMessage>
      <li>
        <ChatBubble author="You">
          <p>{secondQuestion}</p>
        </ChatBubble>
      </li>
      <AgentMessage
        text={stockAnswer}
        before={
          <ToolCallCard
            {...stockCall}
            state="done"
            stateLabel={stateLabels.done}
            inputLabel={callLabels.input}
            outputLabel={callLabels.output}
          />
        }
      />
    </ol>
  );
}
