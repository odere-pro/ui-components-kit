<script lang="ts">
  import type { Component } from 'svelte';

  type Values = Record<string, unknown>;
  type Props = { component: Component<Values>; args: Values };

  const { component: Part, args }: Props = $props();
  let next: Values = $state.raw({});

  export const change = (values: Values): void => {
    next = { ...next, ...values };
  };
</script>

<Part {...args} {...next} />
