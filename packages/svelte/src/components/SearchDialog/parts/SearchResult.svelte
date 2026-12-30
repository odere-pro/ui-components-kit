<script lang="ts">
  import { keySetsOf, resultShortcuts, type GivenGroup } from '@odere-pro/ui-components-kit-core';
  import { moreHorizontal16 } from '@odere-pro/ui-components-kit-icons';
  import { iconNamed } from '../../../icon-named.ts';
  import VisuallyHidden from '../../VisuallyHidden/VisuallyHidden.svelte';

  type Props = { item: GivenGroup['items'][number]; hasMenu: boolean; hasEnter: boolean };

  const { item, hasMenu, hasEnter }: Props = $props();
</script>

{#snippet row()}<svelte:element
    this={item.href === undefined ? 'button' : 'a'}
    {...item.href === undefined
      ? { type: 'button', 'data-value': item.value ?? item.label }
      : { href: item.href }}
    {...hasMenu && item.actions !== undefined
      ? { 'data-actions': JSON.stringify(item.actions) }
      : {}}
    aria-keyshortcuts={resultShortcuts(item, hasMenu)}
    data-part="result"
    data-filter={item.filter}
    role="option"
    aria-selected="false"
    tabindex="-1"
  >
    {#if item.icon !== undefined}{@html iconNamed(
        item.icon,
        16,
      )}{/if}{#if item.mark !== undefined}<span
        data-part="mark"
        data-tone={item.mark}
        aria-hidden="true"
      ></span>{/if}<span data-part="words">
      <span data-part="name">
        {item.label}
      </span>{#if item.mark !== undefined && item.markLabel !== undefined}{' '}<VisuallyHidden
          text={item.markLabel}
        />{/if}{#if item.context !== undefined}{' '}<span data-part="divider" aria-hidden="true">
          ·
        </span>{' '}<span data-part="context">{item.context}</span>{/if}
    </span>{#if item.endText !== undefined}{' '}<span data-part="end">
        {item.endText}
      </span>{/if}{#each keySetsOf(item) as { signs, mac }, set (set)}<span
        data-part="keys"
        data-ui-mac={mac}
        hidden={mac === 'true'}
        aria-hidden="true"
      >
        {#each signs as sign, at (at)}<kbd>{sign}</kbd>{/each}
      </span>{/each}{#if hasEnter}<kbd data-part="enter" aria-hidden="true">↵</kbd>{/if}
  </svelte:element>{/snippet}

{#if hasMenu && item.actions !== undefined}<div>
    {@render row()}<button type="button" data-part="more" aria-hidden="true" tabindex="-1">
      {@html moreHorizontal16}
    </button>
  </div>{:else}{@render row()}{/if}
