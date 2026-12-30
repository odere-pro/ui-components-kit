<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/kbd.css';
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
  const shown = $derived(statusBarItems(items));
  const macItems = $derived(shown.map(({ keySets }) => keySets.length).join());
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

<footer {...root} {@attach whileShown(statusItems.bindStatusBar, macItems)}>
  <ul role="list" data-part="list">
    {#each shown as item, index (index)}<li {...item.root}>
        <svelte:element this={item.tag} {...item.attributes}>
          {#if item.hasMark}<span aria-hidden="true" data-part="mark"></span>{/if}<span
            title={item.cutTitle}
          >
            {item.label}
          </span>{#if item.keySets.length > 0}<span
              class="ui-kbd"
              data-part="keys"
              data-ui-kbd={item.keySets.length > 1 ? '' : undefined}
              aria-hidden="true"
            >
              {#each item.keySets as { signs, mac }, set (set)}<span
                  data-part="keys"
                  data-ui-mac={mac}
                  hidden={mac === 'true'}
                >
                  {#each signs as sign, at (at)}<kbd data-part="sign">{sign}</kbd>{/each}
                </span>{/each}
            </span>{/if}
        </svelte:element>
      </li>{/each}
  </ul>
  <p class="ui-visually-hidden" role="status" data-part="announce">{announce}</p>
</footer>
