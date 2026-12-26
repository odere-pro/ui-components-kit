import ChatBubble from '@odere-pro/ui-components-kit-react/ChatBubble';
import ProvenanceBadge from '@odere-pro/ui-components-kit-react/ProvenanceBadge';

export default function ChatBubbleExample() {
  return (
    <div role="log" aria-label="Messages">
      <ol role="list" style={{ padding: 0, listStyle: 'none' }}>
        <li>
          <ChatBubble author="You">
            <p>Why did the report fail?</p>
          </ChatBubble>
        </li>
        <li>
          <ProvenanceBadge label="Written by" agent="agent-2" />
          <p style={{ color: 'var(--ui-color-muted)' }}>
            The order list has 2 rows with no store. Give me the store of each row.
          </p>
        </li>
      </ol>
    </div>
  );
}
