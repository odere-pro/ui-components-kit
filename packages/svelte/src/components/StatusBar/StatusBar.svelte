<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/status-bar.css';
  import '@odere-pro/ui-components-kit-css/components/visually-hidden.css';
  import {
    statusBar,
    statusBarItems,
    statusBarProblems,
    statusItems,
    type StatusBarProps,
  } from '@odere-pro/ui-components-kit-core';
  import type { HTMLAttributes } from 'svelte/elements';
  import { checked } from '../../checked.ts';
  import type { EventProps } from '../../events.ts';
  import { givenProps } from '../../given-props.ts';
  import { rootAttributes } from '../../root-attributes.ts';
  import { whileShown } from '../../while-shown.ts';

  type Own = StatusBarProps & EventProps<'StatusBar'>;
  type Props = Own & Omit<HTMLAttributes<HTMLElement>, keyof Own>;

  const props: Props = $props();
  const { label, items, announce, ...attributes } = $derived(
    givenProps(statusBar.props, checked('StatusBar', props, statusBarProblems)),
  );
  const root = $derived(
    rootAttributes(
      {
        class: 'ui-status-bar',
        'data-part': 'root',
        'data-ui-status-bar': '',
        'aria-label': label,
      },
      attributes,
    ),
  );
</script>

<footer {...root} {@attach whileShown(statusItems.bindStatusBar)}>
  <ul role="list" data-part="list">
    {#each statusBarItems(items) as item, index (index)}<li {...item.root}>
        <svelte:element this={item.tag} {...item.attributes}>
          {#if item.hasMark}<span aria-hidden="true" data-part="mark"></span>{/if}<span
            title={item.label}
          >
            {item.label}
          </span>
        </svelte:element>
      </li>{/each}
  </ul>
  <p class="ui-visually-hidden" role="status" data-part="announce">{announce}</p>
</footer>
