<script lang="ts">
  import '@odere-pro/ui-components-kit-css/theme.css';
  import './markdown-examples.css';
  import { markdown } from '@odere-pro/ui-components-kit-core';
  import ChatBubble from '../../components/ChatBubble/ChatBubble.svelte';
  import Markdown from '../../components/Markdown/Markdown.svelte';
  import ProvenanceBadge from '../../components/ProvenanceBadge/ProvenanceBadge.svelte';
  import answer from './answer.md?raw';

  const { texts } = markdown.fixtures.default;
</script>

<main class="markdown-answer">
  <h1>Order reports</h1>
  <h2 id="chat-title">The report of 14 March</h2>
  <div role="log" aria-labelledby="chat-title">
    <ol role="list">
      <li>
        <ChatBubble author="You"><p>Why did the report fail?</p></ChatBubble>
      </li>
      <li>
        <ProvenanceBadge label="Written by" agent="agent-2" />
        <Markdown text={answer} {texts} idPrefix="answer-1-" level={2} />
      </li>
      <li>
        <ChatBubble author="You"><p>The store of the 2 orders is North.</p></ChatBubble>
      </li>
    </ol>
  </div>
</main>
