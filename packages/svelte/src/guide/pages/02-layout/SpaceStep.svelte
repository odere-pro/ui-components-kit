<script lang="ts">
  import type { Snippet } from 'svelte';
  import KitCopy from '../../kit/KitCopy.svelte';
  import KitValue from '../../kit/KitValue.svelte';
  import { cssVariable } from '../../kit/tokens.ts';

  type Props = {
    size: string;
    when: string;
    from?: string;
    to?: string;
    sideways?: boolean;
    children: Snippet;
  };

  const { size, when, from, to, sideways = false, children }: Props = $props();
</script>

<div class="layout-step">
  <div>
    <p><KitValue {size} named /></p>
    <p>{when}</p>
    <KitCopy value={cssVariable(size)} label="Copy the CSS variable" />
  </div>
  <div
    class="gap-specimen"
    data-gap={size}
    data-from={from}
    data-to={to}
    data-sideways={sideways ? '' : undefined}
  >
    <div data-gap-part>{@render children()}</div>
    {#if from !== undefined}<div data-gap-band aria-hidden="true"><span></span></div>{/if}
  </div>
</div>
