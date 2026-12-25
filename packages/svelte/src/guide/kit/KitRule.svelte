<script lang="ts">
  import './rule.css';
  import { checkmark16, errorCircle16 } from '@odere-pro/ui-components-kit-icons';
  import type { Snippet } from 'svelte';

  type Props = {
    title: string;
    text: string;
    use: string;
    avoid: string;
    useExample: Snippet;
    avoidExample: Snippet;
  };

  const { title, text, use, avoid, useExample, avoidExample }: Props = $props();
</script>

<div class="kit-rule">
  <h3>{title}</h3>
  <p>{text}</p>
  <div class="kit-rule-examples">
    <figure data-kind="use">
      <div>{@render useExample()}</div>
      <figcaption>
        <strong>{@html checkmark16}Use</strong><span>{use}</span>
      </figcaption>
    </figure>
    <figure data-kind="avoid">
      <div>{@render avoidExample()}</div>
      <figcaption>
        <strong>{@html errorCircle16}Do not use</strong><span>{avoid}</span>
      </figcaption>
    </figure>
  </div>
</div>
