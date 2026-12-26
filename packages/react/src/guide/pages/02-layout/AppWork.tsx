import ChangePreview from '../../../components/ChangePreview/ChangePreview.tsx';
import ChatBubble from '../../../components/ChatBubble/ChatBubble.tsx';
import Composer from '../../../components/Composer/Composer.tsx';
import Kicker from '../../../components/Kicker/Kicker.tsx';
import ProgressLog from '../../../components/ProgressLog/ProgressLog.tsx';
import ProvenanceBadge from '../../../components/ProvenanceBadge/ProvenanceBadge.tsx';
import { change, log, workingText } from './app-data.ts';

export default function AppWork() {
  return (
    <div className="screen-work">
      <div className="screen-chat">
        <Kicker text="Chat" />
        <ChatBubble author="You">
          <p data-guide-question="">Give the new file a free name and try again.</p>
        </ChatBubble>
        <div className="screen-answer" data-when="waits" hidden>
          <ProvenanceBadge label="Written by" agent="agent-2" />
          <p>
            The folder already has a file with the name start.md. I propose start-2.md. Apply the
            change, and I move the docs.
          </p>
        </div>
        <Composer
          label="Reply to the agent"
          placeholder="Reply to the agent"
          sendLabel="Send"
          stopLabel="Stop the agent"
          working={workingText}
          data-working-text={workingText}
        />
      </div>
      <div className="screen-block">
        <div className="screen-block" data-when="works">
          <Kicker text="Steps" />
          <ProgressLog {...log} />
        </div>
        <div className="screen-block" data-when="waits" hidden>
          <Kicker text="The change" />
          <ChangePreview {...change} />
        </div>
      </div>
    </div>
  );
}
