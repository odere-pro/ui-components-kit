<script lang="ts">
  import type { Component } from 'svelte';

  type Values = Record<string, unknown>;
  type Way = 'value' | 'values' | 'checked' | 'open' | 'upper' | 'refuse' | 'none';
  type Props = { component: Component<Values>; args: Values; way: Way; start: unknown };

  const { component, args, way, start }: Props = $props();
  const Part = $derived(
    component as Component<Values, object, 'value' | 'values' | 'checked' | 'open'>,
  );
  let held: unknown = $state((() => start)());
  const list = $derived(held as string[]);

  export const now = (): unknown => $state.snapshot(held);
  export const give = (next: unknown): void => {
    held = next;
  };
  export const add = (item: string): void => {
    list.push(item);
  };
</script>

<form>
  {#if way === 'value'}<Part {...args} bind:value={held} />
  {:else if way === 'values'}<Part {...args} bind:values={held} />
  {:else if way === 'checked'}<Part {...args} bind:checked={held} />
  {:else if way === 'open'}<Part {...args} bind:open={held} />
  {:else if way === 'upper'}<Part
      {...args}
      bind:value={() => held, (next) => (held = String(next).toUpperCase())}
    />
  {:else if way === 'refuse'}<Part {...args} bind:value={() => held, () => undefined} />
  {:else}<Part {...args} value={held} />{/if}
  <button type="reset">Reset</button>
</form>
