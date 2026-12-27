<script lang="ts">
  import '@odere-pro/ui-components-kit-css/theme.css';
  import ChangePreview from '@odere-pro/ui-components-kit-svelte/ChangePreview.svelte';
  import ChatBubble from '@odere-pro/ui-components-kit-svelte/ChatBubble.svelte';
  import Composer from '@odere-pro/ui-components-kit-svelte/Composer.svelte';
  import ErrorNote from '@odere-pro/ui-components-kit-svelte/ErrorNote.svelte';
  import ProvenanceBadge from '@odere-pro/ui-components-kit-svelte/ProvenanceBadge.svelte';

  const messages = $state([
    { from: 'user', text: 'Why is the total too high?' },
    { from: 'agent', text: 'The report counts the closed orders too. Look at the change.' },
  ]);
  let working: string | undefined = $state();
  let run: AbortController | undefined;

  const askAgent = async (text: string, signal: AbortSignal): Promise<string> => {
    await new Promise((done) => setTimeout(done, 1000));
    signal.throwIfAborted();
    return `I read "${text}". Call your own agent here.`;
  };

  const send = async (text: string) => {
    run?.abort();
    const own = new AbortController();
    run = own;
    messages.push({ from: 'user', text });
    working = 'agent-2 reads the orders';
    try {
      messages.push({ from: 'agent', text: await askAgent(text, own.signal) });
    } catch {
      if (!own.signal.aborted)
        messages.push({
          from: 'error',
          text: 'The agent did not answer. Send your message again.',
        });
    } finally {
      if (run === own) working = undefined;
    }
  };

  const stop = () => {
    run?.abort();
    working = undefined;
  };
</script>

<svelte:head><title>Chat with the agent</title></svelte:head>

<main>
  <h1>Count the orders</h1>
  <div class="work">
    <section aria-label="Chat" class="chat">
      <div role="log" aria-label="Messages">
        <ol>
          {#each messages as { from, text }, index (index)}
            <li class={from}>
              {#if from === 'user'}
                <ChatBubble author="You"><p>{text}</p></ChatBubble>
              {:else if from === 'error'}
                <ErrorNote errorLabel="Error." message={text} />
              {:else}
                <ProvenanceBadge label="Written by" agent="agent-2" />
                <p>{text}</p>
              {/if}
            </li>
          {/each}
        </ol>
      </div>
      <Composer
        label="Message to the agent"
        placeholder="Reply to the agent"
        sendLabel="Send"
        stopLabel="Stop the agent"
        {working}
        onsend={(event) => send(event.detail.text)}
        onstop={stop}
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
    />
  </div>
</main>

<style>
  .work {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr));
    align-items: start;
    gap: var(--ui-space-7);
  }

  .chat,
  ol {
    display: grid;
    gap: var(--ui-space-5);
  }

  ol {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .user {
    justify-self: end;
  }

  .agent {
    display: grid;
    justify-items: start;
    gap: var(--ui-space-3);
  }

  .agent > p {
    margin: 0;
    color: var(--ui-color-muted);
  }
</style>
