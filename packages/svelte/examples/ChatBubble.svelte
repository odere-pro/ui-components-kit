<script lang="ts">
  import ChatBubble from '@odere-pro/ui-components-kit-svelte/ChatBubble.svelte';
  import ProvenanceBadge from '@odere-pro/ui-components-kit-svelte/ProvenanceBadge.svelte';
</script>

<div role="log" aria-label="Messages">
  <ol role="list">
    <li>
      <ChatBubble author="You"><p>Why did the report fail?</p></ChatBubble>
    </li>
    <li>
      <ProvenanceBadge label="Written by" agent="agent-2" />
      <p>The order list has 2 rows with no store. Give me the store of each row.</p>
    </li>
  </ol>
</div>

<style>
  ol {
    padding: 0;
    list-style: none;
  }

  li > p {
    color: var(--ui-color-muted);
  }
</style>
