<script lang="ts">
  import './charts.css';
  import type { Snippet } from 'svelte';

  type Props = {
    question: string;
    component: string;
    use: string;
    avoid: string;
    children: Snippet;
  };

  const { question, component, use, avoid, children }: Props = $props();
</script>

<div class="charts-choice">
  <h3>{question}</h3>
  <p><code>{component}</code></p>
  <div class="charts-live">{@render children()}</div>
  <p><strong>Use</strong> {use}</p>
  <p><strong>Do not use</strong> {avoid}</p>
</div>
