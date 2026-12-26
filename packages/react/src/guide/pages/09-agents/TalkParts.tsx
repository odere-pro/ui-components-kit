import ChatBubble from '../../../components/ChatBubble/ChatBubble.tsx';
import Composer from '../../../components/Composer/Composer.tsx';
import ProvenanceBadge from '../../../components/ProvenanceBadge/ProvenanceBadge.tsx';
import PartGuide from './PartGuide.tsx';
import { agent } from './case-data.ts';

export default function TalkParts() {
  return (
    <div>
      <PartGuide
        name="Composer"
        job="The field where the user writes to an agent. Enter sends, and Shift+Enter makes a new line."
        use="Under the chat, 1 time on a page. The user can write while the agent works."
        avoid="For a search or for a value in a form. Use a Field."
      >
        <Composer
          label="Message to the agent, example"
          placeholder="Write a task for the agent"
          sendLabel="Send"
          attachLabel="Attach a file"
        />
      </PartGuide>
      <PartGuide
        name="ChatBubble"
        job="One message of the user. It sits at the right side on a background."
        use="For the words of the user only."
        avoid="For the words of the agent. Then the user cannot see at a glance who wrote what."
      >
        <ChatBubble author="You">
          <p>Count only the open orders.</p>
        </ChatBubble>
      </PartGuide>
      <PartGuide
        name="ProvenanceBadge"
        job="Says that an agent wrote the text under it."
        use="Above each text of an agent, also outside a chat, such as a summary on a report page."
        avoid="To show a state. It says who, not how it goes."
      >
        <ProvenanceBadge label="Written by" agent={agent} />
        <p className="part-guide-answer">The report now counts only the open orders.</p>
      </PartGuide>
    </div>
  );
}
