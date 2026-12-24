<script lang="ts">
  import './contrast.css';
  import Badge from '../../components/Badge/Badge.svelte';
  import { whileShown } from '../../while-shown.ts';
  import { bindKitTool } from './bind.ts';
  import { needOf, type Use } from './contrast.ts';
  import { cssVariable, pathOf } from './tokens.ts';

  type Props = { text: string; ground: string; pair: string; use?: Use };

  const { text, ground, pair, use = 'text' }: Props = $props();
  const style = $derived(`--kit-front: ${cssVariable(text)}; --kit-behind: ${cssVariable(ground)}`);
</script>

<div
  class="kit-contrast"
  data-kit-contrast={text}
  data-ground={ground}
  data-use={use}
  {@attach whileShown(bindKitTool, [text, ground, use])}
>
  <div class="kit-contrast-sample" {style} data-use={use} aria-hidden="true">
    <div>
      {#if use === 'mark'}<span></span><span></span>{:else}<span>Read me</span>{/if}
    </div>
  </div>
  <div class="kit-contrast-pair">
    <strong>{pair}</strong><code data-kit-codes></code><code>
      {pathOf(text)} on {pathOf(ground)}
    </code>
  </div>
  <p class="kit-contrast-ratio" data-kit-ratio></p>
  <div class="kit-contrast-verdict">
    <span data-kit-result="pass" hidden><Badge label="Pass" tone="pass" /></span><span
      data-kit-result="fail"
      hidden
    >
      <Badge label="Fail" tone="fail" />
    </span><span>{needOf(use)}</span>
  </div>
</div>
