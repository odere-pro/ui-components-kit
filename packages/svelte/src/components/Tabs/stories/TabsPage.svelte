<script lang="ts">
  import type { TabsProps } from '@odere-pro/ui-components-kit-core';
  import Button from '../../Button/Button.svelte';
  import Tabs from '../Tabs.svelte';

  type Props = TabsProps & { action?: string; refuses?: boolean };

  const { action, refuses = false, items, current, ...tabs }: Props = $props();
  const closed = $state<string[]>([]);
  let chosen = $state<string>();
  const open = $derived(items.filter(({ value }) => !closed.includes(value)));
  const asked = $derived(chosen ?? current);
  const shown = $derived(open.some(({ value }) => value === asked) ? asked : undefined);

  const close = (event: CustomEvent<{ value: string }>) => {
    if (refuses) event.preventDefault();
    else closed.push(event.detail.value);
  };
</script>

{#snippet button()}<Button label={action ?? ''} />{/snippet}

<div data-tabs-page data-refuses={String(refuses)}>
  <Tabs
    {...tabs}
    items={open}
    current={shown}
    onchooseTab={(event) => (chosen = event.detail.value)}
    oncloseTab={close}
    {...action === undefined ? {} : { actions: button }}
  />
  {#each open as { panel, label, value } (value)}{#if panel}<div
        id={panel}
        style="padding-block: var(--ui-space-5)"
      >
        {`The view ${label} of the store.`}
      </div>{/if}{/each}
</div>
