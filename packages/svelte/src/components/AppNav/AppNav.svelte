<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/app-nav.css';
  import {
    appNav,
    appNavGroups,
    appNavList,
    appNavProblems,
    partId,
    type AppNavItem,
    type AppNavProps,
  } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import { chevronDown16, navigation16 } from '@odere-pro/ui-components-kit-icons';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import { iconNamed, missingIcons } from '../../icon-named.ts';
  import { whileShown } from '../../while-shown.ts';
  import Button from '../Button/Button.svelte';

  type Own = AppNavProps & { end?: Snippet };
  type Props = Own & Omit<HTMLAttributes<HTMLElement>, keyof Own>;

  const uid = $props.id();
  const { end, ...props }: Props = $props();
  const { label, appName, menuLabel, moreLabel, items, ...attributes } = $derived(
    givenProps(
      appNav.props,
      checked('AppNav', props, (given) => [
        ...appNavProblems(given),
        ...missingIcons(givenProps(appNav.props, given).items ?? [], 20),
      ]),
    ),
  );
  const list = partId('app-nav', 'list', uid);
  const moreList = partId('app-nav', 'more', uid);
  const groupId = partId('app-nav', 'group', uid);
  const current = $derived(items.find((item) => item.current === true));
  const groups = $derived(
    appNavGroups(items).map((group, at) => ({
      ...group,
      id: `${groupId}-${String(at)}`,
    })),
  );
  const root = $derived(
    rootAttributes(
      { class: 'ui-app-nav', 'aria-label': label, 'data-part': 'root', 'data-ui-app-nav': '' },
      attributes,
    ),
  );
</script>

{#snippet links(entries: AppNavItem[])}{#each entries as item, i (i)}<li>
      <a
        href={item.href}
        data-part="link"
        aria-current={item.current === true ? 'page' : undefined}
      >
        {#if item.icon !== undefined}{@html iconNamed(item.icon, 20)}{/if}<span>
          {item.label}
        </span>
      </a>
    </li>{/each}{/snippet}

<nav {...root} {@attach whileShown(appNavList.bindAppNav, moreLabel !== undefined)}>
  {#if appName !== undefined}<p data-part="app-name">{appName}</p>{/if}
  <Button
    label={menuLabel}
    iconAlone
    hidden
    data-part="menu-button"
    aria-expanded="false"
    aria-controls={list}
  >
    {@html navigation16}
  </Button>
  {#if current}<p data-part="page-name" aria-hidden="true">{current.label}</p>{/if}
  <ul id={list} role="list" data-part="list">
    {#each groups as group (group.id)}{#if group.label === undefined}{@render links(
          group.items,
        )}{:else}<li data-part="group">
          <p id={group.id}>{group.label}</p>
          <ul role="list" aria-labelledby={group.id}>{@render links(group.items)}</ul>
        </li>{/if}{/each}
  </ul>
  {#if moreLabel !== undefined}<div data-part="more" hidden>
      <Button
        label={moreLabel}
        data-part="more-button"
        aria-expanded="false"
        aria-controls={moreList}
      >
        {@html chevronDown16}
      </Button>
      <ul id={moreList} role="list" data-part="more-list">
        {#each items as item, i (i)}<li hidden>
            <a href={item.href} data-part="link">
              {#if item.icon !== undefined}{@html iconNamed(item.icon, 20)}{/if}<span>
                {item.label}
              </span>
            </a>
          </li>{/each}
      </ul>
    </div>{/if}
  {#if end}<div data-part="end">{@render end()}</div>{/if}
</nav>
