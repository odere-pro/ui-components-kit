'use client';

import './assistant.css';
import { renderToStaticMarkup } from 'react-dom/server';
import ChangePreview from '../../components/ChangePreview/ChangePreview.tsx';
import ChatBubble from '../../components/ChatBubble/ChatBubble.tsx';
import Composer from '../../components/Composer/Composer.tsx';
import ErrorNote from '../../components/ErrorNote/ErrorNote.tsx';
import VisuallyHidden from '../../components/VisuallyHidden/VisuallyHidden.tsx';
import { answerAfter } from '../../compositions/shared/fake-server.ts';
import StoreApp from '../shared/StoreApp.tsx';
import AgentMessage from './AgentMessage.tsx';
import Messages from './Messages.tsx';
import { assistant } from './assistant-script.ts';
import { agent, decisions, proposal } from './data.ts';
import { replies } from './replies.ts';

const answers = [...replies, ...Object.entries(decisions).map(([name, text]) => ({ name, text }))];
const messages = {
  you: (
    <li>
      <ChatBubble author="You" isNew>
        <p data-text="" />
      </ChatBubble>
    </li>
  ),
  stopped: (
    <li>
      <p className="example-small">{`You stopped ${agent}. It changed nothing.`}</p>
    </li>
  ),
  'no-answer': (
    <li>
      <ErrorNote
        errorLabel="Error."
        message={`${agent} did not answer. Your message is safe.`}
        buttonLabel="Try again"
      />
    </li>
  ),
  ...Object.fromEntries(answers.map(({ name, text }) => [name, <AgentMessage text={text} />])),
};
const templates = Object.entries(messages).map(([name, message]) => ({
  name,
  html: renderToStaticMarkup(message),
}));
const bind = assistant(answerAfter(2));

export default function Assistant() {
  return (
    <StoreApp
      name="assistant"
      current="assistant"
      title="Assistant"
      lead="Ask about the orders and the stock. The agent changes nothing before you apply it."
      bind={bind}
    >
      <div className="store-app-pair">
        <section aria-labelledby="assistant-chat">
          <h2 id="assistant-chat" className="assistant-title">
            <VisuallyHidden text={`Chat with ${agent}`} />
          </h2>
          <div className="assistant-chat">
            <div role="log" aria-label="Messages" tabIndex={0} data-messages="">
              <Messages />
            </div>
            <Composer
              label={`Message to ${agent}`}
              placeholder="Ask about an order"
              sendLabel="Send"
              stopLabel="Stop the agent"
            />
          </div>
        </section>
        <section aria-labelledby="assistant-change">
          <h2 id="assistant-change" className="assistant-title">
            <VisuallyHidden text="Change to decide on" />
          </h2>
          <ChangePreview {...proposal} />
        </section>
      </div>
      {templates.map(({ name, html }) => (
        <template key={name} data-message={name} dangerouslySetInnerHTML={{ __html: html }} />
      ))}
    </StoreApp>
  );
}
