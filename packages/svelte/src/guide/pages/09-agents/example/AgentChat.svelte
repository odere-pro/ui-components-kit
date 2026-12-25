<script lang="ts">
  import { compose } from '@odere-pro/ui-components-kit-core';
  import ChatBubble from '../../../../components/ChatBubble/ChatBubble.svelte';
  import Composer from '../../../../components/Composer/Composer.svelte';
  import ErrorNote from '../../../../components/ErrorNote/ErrorNote.svelte';
  import ProvenanceBadge from '../../../../components/ProvenanceBadge/ProvenanceBadge.svelte';

  const start = (chat: HTMLElement) => {
    const log = chat.querySelector('[data-log]');
    const error = chat.querySelector<HTMLElement>('[data-error]');
    const composer = chat.querySelector<HTMLElement>('.ui-composer');
    if (!log || !error || !composer) return;
    let run: AbortController | undefined;

    const add = (from: 'user' | 'agent', text: string) => {
      const template = chat.querySelector<HTMLTemplateElement>(`template[data-from="${from}"]`);
      const message = template?.content.cloneNode(true) as DocumentFragment;
      message.querySelector('[data-text]')?.append(text);
      log.append(message);
    };

    const ask = async (text: string) => {
      const { signal } = (run = new AbortController());
      error.hidden = true;
      add('user', text);
      compose.setWorking(composer, 'agent-2 writes a reply');
      try {
        const answer = await fetch('/api/agent', { method: 'POST', body: text, signal });
        if (!answer.ok) throw new Error(`The server answered ${answer.status}`);
        add('agent', await answer.text());
      } catch {
        error.hidden = signal.aborted;
      }
      compose.setWorking(composer, undefined);
      run = undefined;
    };

    composer.addEventListener('send', (event) => {
      if (run) event.preventDefault();
      else void ask((event as CustomEvent<{ text: string }>).detail.text);
    });
    composer.addEventListener('stop', () => run?.abort());
    return () => run?.abort();
  };
</script>

<agent-chat {@attach start}>
  <div data-log role="log" aria-label="Chat with the agent"></div>
  <div data-error hidden>
    <ErrorNote errorLabel="Error." message="The agent did not answer. Send your message again." />
  </div>
  <Composer
    label="Message to the agent"
    placeholder="Write a task for the agent"
    sendLabel="Send"
    stopLabel="Stop the agent"
  />
  <template data-from="user">
    <ChatBubble author="You" isNew><p data-text></p></ChatBubble>
  </template>
  <template data-from="agent">
    <div>
      <ProvenanceBadge label="Written by" agent="agent-2" />
      <p data-text></p>
    </div>
  </template>
</agent-chat>

<style>
  agent-chat,
  [data-log] {
    display: grid;
    gap: var(--ui-space-5);
  }

  [data-log] > :global(div > p) {
    margin: var(--ui-space-3) 0 0;
    color: var(--ui-color-muted);
  }
</style>
