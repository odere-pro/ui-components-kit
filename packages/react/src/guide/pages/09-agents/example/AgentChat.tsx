'use client';

import { useEffect, useRef, useState } from 'react';
import ChatBubble from '../../../../components/ChatBubble/ChatBubble.tsx';
import Composer from '../../../../components/Composer/Composer.tsx';
import ErrorNote from '../../../../components/ErrorNote/ErrorNote.tsx';
import ProvenanceBadge from '../../../../components/ProvenanceBadge/ProvenanceBadge.tsx';

type Message = { id: number; from: 'user' | 'agent'; text: string };

const styles = `
  .agent-chat,
  .agent-chat [role='log'] {
    display: grid;
    gap: var(--ui-space-5);
  }

  .agent-chat [role='log'] > div > p {
    margin: var(--ui-space-3) 0 0;
    color: var(--ui-color-muted);
  }
`;

export default function AgentChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [working, setWorking] = useState(false);
  const [hasError, setHasError] = useState(false);
  const run = useRef<AbortController>(undefined);

  useEffect(() => () => run.current?.abort(), []);

  const add = (from: Message['from'], text: string) =>
    setMessages((before) => [...before, { id: before.length, from, text }]);

  const ask = async (text: string) => {
    const { signal } = (run.current = new AbortController());
    setHasError(false);
    add('user', text);
    setWorking(true);
    try {
      const answer = await fetch('/api/agent', { method: 'POST', body: text, signal });
      if (!answer.ok) throw new Error(`The server answered ${answer.status}`);
      add('agent', await answer.text());
    } catch {
      setHasError(!signal.aborted);
    }
    setWorking(false);
    run.current = undefined;
  };

  return (
    <div className="agent-chat">
      <style href="agent-chat" precedence="medium">
        {styles}
      </style>
      <div role="log" aria-label="Chat with the agent">
        {messages.map(({ id, from, text }) =>
          from === 'user' ? (
            <ChatBubble key={id} author="You" isNew>
              <p>{text}</p>
            </ChatBubble>
          ) : (
            <div key={id}>
              <ProvenanceBadge label="Written by" agent="agent-2" />
              <p>{text}</p>
            </div>
          ),
        )}
      </div>
      {hasError && (
        <ErrorNote
          errorLabel="Error."
          message="The agent did not answer. Send your message again."
        />
      )}
      <Composer
        label="Message to the agent"
        placeholder="Write a task for the agent"
        sendLabel="Send"
        stopLabel="Stop the agent"
        working={working ? 'agent-2 writes a reply' : undefined}
        onSend={(event) => {
          if (run.current) event.preventDefault();
          else void ask(event.detail.text);
        }}
        onStop={() => run.current?.abort()}
      />
    </div>
  );
}
