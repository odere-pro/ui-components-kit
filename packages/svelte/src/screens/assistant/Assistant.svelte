<script lang="ts">
  import './assistant.css';
  import ChangePreview from '../../components/ChangePreview/ChangePreview.svelte';
  import ChatBubble from '../../components/ChatBubble/ChatBubble.svelte';
  import Composer from '../../components/Composer/Composer.svelte';
  import ErrorNote from '../../components/ErrorNote/ErrorNote.svelte';
  import ProgressLog from '../../components/ProgressLog/ProgressLog.svelte';
  import ToolCallCard from '../../components/ToolCallCard/ToolCallCard.svelte';
  import VisuallyHidden from '../../components/VisuallyHidden/VisuallyHidden.svelte';
  import WorkSummary from '../../components/WorkSummary/WorkSummary.svelte';
  import { answerAfter } from '../../compositions/shared/fake-server.ts';
  import StoreApp from '../shared/StoreApp.svelte';
  import AgentMessage from './AgentMessage.svelte';
  import { assistant } from './assistant.ts';
  import {
    agent,
    callLabels,
    decisions,
    firstQuestion,
    lateAnswer,
    proposal,
    secondQuestion,
    stateLabels,
    steps,
    stockAnswer,
    stockCall,
  } from './data.ts';
  import { replies } from './replies.ts';

  const answers = [
    ...replies,
    ...Object.entries(decisions).map(([name, text]) => ({ name, text })),
  ];
</script>

<StoreApp
  name="assistant"
  current="assistant"
  title="Assistant"
  lead="Ask about the orders and the stock. The agent changes nothing before you apply it."
  bind={assistant(answerAfter(2))}
>
  <div class="store-app-pair">
    <section aria-labelledby="assistant-chat">
      <h2 id="assistant-chat" class="assistant-title">
        <VisuallyHidden text={`Chat with ${agent}`} />
      </h2>
      <div class="assistant-chat">
        <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
        <div role="log" aria-label="Messages" tabindex="0" data-messages>
          <ol role="list">
            <li>
              <ChatBubble author="You"><p>{firstQuestion}</p></ChatBubble>
            </li>
            <AgentMessage text={lateAnswer}>
              <div>
                <WorkSummary
                  filesRead={2}
                  filesChanged={0}
                  commands={1}
                  duration="6 s"
                  label="Steps"
                  texts={{
                    filesRead: '{count} files read',
                    filesChanged: '{count} files changed',
                    commands: '{count} command',
                  }}
                />
                <ProgressLog
                  label={`${steps.length} steps`}
                  state="done"
                  {steps}
                  {stateLabels}
                  {callLabels}
                />
              </div>
            </AgentMessage>
            <li>
              <ChatBubble author="You"><p>{secondQuestion}</p></ChatBubble>
            </li>
            <AgentMessage text={stockAnswer}>
              {#snippet before()}
                <ToolCallCard
                  {...stockCall}
                  state="done"
                  stateLabel={stateLabels.done}
                  inputLabel={callLabels.input}
                  outputLabel={callLabels.output}
                />
              {/snippet}
            </AgentMessage>
          </ol>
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
      <h2 id="assistant-change" class="assistant-title">
        <VisuallyHidden text="Change to decide on" />
      </h2>
      <ChangePreview {...proposal} />
    </section>
  </div>
  <template data-message="you">
    <li>
      <ChatBubble author="You" isNew><p data-text></p></ChatBubble>
    </li>
  </template>
  <template data-message="stopped">
    <li><p class="example-small">You stopped {agent}. It changed nothing.</p></li>
  </template>
  <template data-message="no-answer">
    <li>
      <ErrorNote
        errorLabel="Error."
        message={`${agent} did not answer. Your message is safe.`}
        buttonLabel="Try again"
      />
    </li>
  </template>
  {#each answers as { name, text } (name)}
    <template data-message={name}><AgentMessage {text} /></template>
  {/each}
</StoreApp>
