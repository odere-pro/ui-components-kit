<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/tabs.css';
  import {
    partId,
    tabList,
    tabs,
    tabsForm,
    tabsProblems,
    type TabsProps,
  } from '@odere-pro/ui-components-kit-core';
  import { dismiss16 } from '@odere-pro/ui-components-kit-icons';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { checked } from '../../checked.ts';
  import type { EventProps } from '../../events.ts';
  import { givenProps } from '../../given-props.ts';
  import { iconNamed, missingIcons } from '../../icon-named.ts';
  import { rootAttributes } from '../../root-attributes.ts';
  import { whileShown } from '../../while-shown.ts';

  type Own = TabsProps & EventProps<'Tabs'> & { actions?: Snippet };
  type Props = Own & Omit<HTMLAttributes<HTMLElement>, keyof Own>;

  const uid = $props.id();
  const { actions, ...props }: Props = $props();
  const { label, items, current, closeHint, closeLabel, ...attributes } = $derived(
    givenProps(
      tabs.props,
      checked('Tabs', props, (given) => [
        ...tabsProblems(given),
        ...missingIcons(givenProps(tabs.props, given).items ?? [], 16),
      ]),
    ),
  );
  const form = $derived(tabsForm({ label, items, current }, partId('tabs', 'tab', uid)));
  const tag = $derived(form.tags.root);
  const root = $derived(rootAttributes({ class: 'ui-tabs', ...form.root }, attributes));
</script>

<svelte:element this={tag} {...root} {@attach whileShown(tabList.bindTabs, tag)}>
  <svelte:element this={form.tags.row} {...form.row}>
    {#each items as item, index (item.value)}<svelte:element this={form.tags.item} {...form.item}>
        <svelte:element
          this={form.tags.tab}
          {...form.tabs[index]?.attributes}
          tabindex={form.tabs[index]?.stop}
        >
          {#if item.icon !== undefined}{@html iconNamed(item.icon, 16)}{/if}<span
            title={item.label}
          >
            {item.label}
          </span>{#if item.count !== undefined}{' '}<span data-part="count">{item.count}</span>{/if}
        </svelte:element>{#if item.closable === true}<button
            type="button"
            data-part="close"
            title={closeLabel}
            aria-hidden="true"
            tabindex="-1"
          >
            {@html dismiss16}
          </button>{/if}
      </svelte:element>{/each}
  </svelte:element>
  {#if form.hint !== undefined}<span id={form.hint} hidden>{closeHint}</span>{/if}
  {#if actions}<div data-part="actions">{@render actions()}</div>{/if}
</svelte:element>
