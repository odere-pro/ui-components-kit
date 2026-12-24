<script lang="ts">
  import type { Component } from 'svelte';

  type Values = Record<string, unknown>;
  type Props = { component: Component<Values>; args: Values; first: Values };

  const { component: Part, args, first }: Props = $props();
  let next: Values | undefined = $state.raw();

  export const listen = (listeners: Values): void => {
    next = listeners;
  };
</script>

<Part {...args} {...next ?? first} />
