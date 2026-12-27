'use client';

import '@odere-pro/ui-components-kit-css/theme.css';
import { useRef, useState, type CSSProperties } from 'react';
import ChangePreview from '@odere-pro/ui-components-kit-react/ChangePreview';
import ChatBubble from '@odere-pro/ui-components-kit-react/ChatBubble';
import Composer from '@odere-pro/ui-components-kit-react/Composer';
import ErrorNote from '@odere-pro/ui-components-kit-react/ErrorNote';
import ProvenanceBadge from '@odere-pro/ui-components-kit-react/ProvenanceBadge';

type Message = { from: 'user' | 'agent' | 'error'; text: string };

const firstMessages: Message[] = [
  { from: 'user', text: 'Why is the total too high?' },
  { from: 'agent', text: 'The report counts the closed orders too. Look at the change.' },
];

const work: CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
  alignItems: 'start',
  gap: 'var(--ui-space-7)',
};
const chat: CSSProperties = { display: 'grid', gap: 'var(--ui-space-5)' };
const list: CSSProperties = { ...chat, margin: 0, padding: 0, listStyle: 'none' };
const agentMessage: CSSProperties = {
  display: 'grid',
  justifyItems: 'start',
  gap: 'var(--ui-space-3)',
};
const agentText: CSSProperties = { margin: 0, color: 'var(--ui-color-muted)' };

const askAgent = async (text: string, signal: AbortSignal): Promise<string> => {
  await new Promise((done) => setTimeout(done, 1000));
  signal.throwIfAborted();
  return `I read "${text}". Call your own agent here.`;
};

export default function AgentChat() {
  const [messages, setMessages] = useState(firstMessages);
  const [working, setWorking] = useState<string>();
  const run = useRef<AbortController>(null);

  const add = (message: Message) => setMessages((all) => [...all, message]);

  const send = async (text: string) => {
    run.current?.abort();
    const own = new AbortController();
    run.current = own;
    add({ from: 'user', text });
    setWorking('agent-2 reads the orders');
    try {
      add({ from: 'agent', text: await askAgent(text, own.signal) });
    } catch {
      if (!own.signal.aborted)
        add({ from: 'error', text: 'The agent did not answer. Send your message again.' });
    } finally {
      if (run.current === own) setWorking(undefined);
    }
  };

  const stop = () => {
    run.current?.abort();
    setWorking(undefined);
  };

  return (
    <main>
      <title>Chat with the agent</title>
      <h1>Count the orders</h1>
      <div style={work}>
        <section aria-label="Chat" style={chat}>
          <div role="log" aria-label="Messages">
            <ol style={list}>
              {messages.map(({ from, text }, index) =>
                from === 'user' ? (
                  <li key={index} style={{ justifySelf: 'end' }}>
                    <ChatBubble author="You">
                      <p>{text}</p>
                    </ChatBubble>
                  </li>
                ) : from === 'error' ? (
                  <li key={index}>
                    <ErrorNote errorLabel="Error." message={text} />
                  </li>
                ) : (
                  <li key={index} style={agentMessage}>
                    <ProvenanceBadge label="Written by" agent="agent-2" />
                    <p style={agentText}>{text}</p>
                  </li>
                ),
              )}
            </ol>
          </div>
          <Composer
            label="Message to the agent"
            placeholder="Reply to the agent"
            sendLabel="Send"
            stopLabel="Stop the agent"
            working={working}
            onSend={(event) => void send(event.detail.text)}
            onStop={stop}
          />
        </section>
        <ChangePreview
          title="Count only the open orders"
          file="src/report.ts"
          lines={[
            { change: 'removed', text: '  return orders.length;' },
            { change: 'added', text: '  return orders.filter(isOpen).length;' },
          ]}
          applyLabel="Apply"
          discardLabel="Discard"
          acceptedText="Applied"
          rejectedText="Discarded"
          removedText="Removed"
          addedText="Added"
          onApply={() => console.log('Change the file on the server here')}
        />
      </div>
    </main>
  );
}
