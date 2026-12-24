<script lang="ts">
  import type { Component } from 'svelte';
  import Tooltip from '../components/Tooltip/Tooltip.svelte';

  type Values = Record<string, unknown>;
  type Props = { component: Component<Values> | undefined; args: Values };

  const { component: Part, args }: Props = $props();
  let next: Values = $state.raw({});

  export const change = (values: Values): void => {
    next = { ...next, ...values };
  };
</script>

{#if Part}<Part {...args} {...next} />{:else}<Tooltip text="Copies the name">
    {#key next.turn}<button type="button">Copy {next.turn}</button>{/key}
  </Tooltip>{/if}
