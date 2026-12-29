<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/button.css';
  import '@odere-pro/ui-components-kit-css/components/menu.css';
  import {
    menu,
    menuList,
    menuProblems,
    partId,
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
    {#each items as item, i (item.value)}{#if item.divider === true && i > 0}<div
          role="separator"
          data-part="divider"
        ></div>{/if}<button
        type="button"
        data-part="entry"
        role="menuitem"
        tabindex="-1"
        data-value={item.value}
        aria-current={item.current === true ? 'true' : undefined}
        aria-disabled={item.disabled === true ? 'true' : undefined}
      >
        {#if item.icon !== undefined}{@html iconNamed(item.icon, 16)}{/if}<span>
          {item.label}
        </span>{#if item.current === true}<span data-part="check">{@html checkmark16}</span>{/if}
      </button>{/each}
  </div>
</div>
