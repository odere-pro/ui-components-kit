<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/button.css';
  import '@odere-pro/ui-components-kit-css/components/menu.css';
  import {
    menu,
    menuList,
    menuParts,
    menuProblems,
    partId,
    type MenuEntry,
    type MenuProps,
  } from '@odere-pro/ui-components-kit-core';
  import { checkmark16 } from '@odere-pro/ui-components-kit-icons';
  import { givenProps } from '../../given-props.ts';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import type { EventProps } from '../../events.ts';
  import { iconNamed, missingIcons } from '../../icon-named.ts';
  import { whileShown } from '../../while-shown.ts';
  import Button from '../Button/Button.svelte';

  type Own = MenuProps & EventProps<'Menu'> & { icon?: Snippet };
  type Props = Own & Omit<HTMLAttributes<HTMLDivElement>, keyof Own>;

  const uid = $props.id();
  const { icon, ...props }: Props = $props();
  const { label, items, iconAlone, ...attributes } = $derived(
    givenProps(
      menu.props,
      checked('Menu', props, (given) => [
        ...menuProblems(given),
        ...missingIcons(givenProps(menu.props, given).items ?? [], 16),
      ]),
    ),
  );
  const triggerId = partId('menu', 'trigger', uid);
  const listId = partId('menu', 'list', uid);
  const root = $derived(
    rootAttributes({ class: 'ui-menu', 'data-part': 'root', 'data-ui-menu': '' }, attributes),
  );
</script>

{#snippet drawn(entries: readonly MenuEntry[])}{#each entries as entry (entry.value)}<button
      type="button"
      data-part="entry"
      tabindex="-1"
      {...entry.attributes}
    >
      {#if entry.icon !== undefined}{@html iconNamed(entry.icon, 16)}{/if}<span>
        {entry.label}
      </span>{#if entry.isCurrent}<span data-part="check">{@html checkmark16}</span>{/if}
    </button>{/each}{/snippet}

<div {...root} {@attach whileShown(menuList.bindMenu)}>
  <Button
    id={triggerId}
    {label}
    iconAlone={iconAlone === true}
    aria-haspopup="menu"
    aria-expanded="false"
    aria-controls={listId}
    hidden
    {...icon ? { children: icon } : {}}
  />
  <div id={listId} data-part="list" role="menu" popover="manual" aria-labelledby={triggerId}>
    {#each menuParts(items) as { set, hasLine, entries } (entries[0]?.value)}{#if hasLine}<div
          role="separator"
          data-part="divider"
        ></div>{/if}{#if set === undefined}{@render drawn(entries)}{:else}<div
          role="group"
          data-part="set"
          aria-label={set}
        >
          {@render drawn(entries)}
        </div>{/if}{/each}
  </div>
</div>
