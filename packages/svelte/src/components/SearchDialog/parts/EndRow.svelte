<script lang="ts">
  import type { SearchDialogProps } from '@odere-pro/ui-components-kit-core';
  import Button from '../../Button/Button.svelte';

  type Props = {
    id: string;
    menuId: string;
    hints: NonNullable<SearchDialogProps['hints']>;
    actionsLabel: string | undefined;
    composeLabel: string | undefined;
    altKey: string | undefined;
  };

  const { id, menuId, hints, actionsLabel, composeLabel, altKey }: Props = $props();
  const hasEndRow = $derived(actionsLabel !== undefined || composeLabel !== undefined);
</script>

{#snippet capsOf(keys: readonly string[])}{#each keys as cap, i (i)}<kbd>
      {cap}
    </kbd>{/each}{/snippet}

{#snippet hintRow()}{#if hints.length > 0}<p data-part="hints">
      {#each hints as hint, i (i)}<span data-part="hint">
          {hint.label}{' '}<span data-part="keys">{@render capsOf(hint.keys)}</span>
        </span>{/each}
    </p>{/if}{/snippet}

{#if hasEndRow}<div data-part="end-row" {id}>
    {@render hintRow()}{#if actionsLabel !== undefined}<div class="ui-menu">
        <Button
          label={actionsLabel}
          aria-haspopup="menu"
          aria-expanded="false"
          aria-controls={menuId}
          aria-disabled="true"
        >
          {#snippet labelContent()}
            <span data-part="label">
              {actionsLabel}
            </span>{#if altKey !== undefined}<span data-part="keys">
                <kbd data-ui-mac="true" hidden>⌥</kbd><kbd data-ui-mac="false">
                  {altKey}
                </kbd><kbd> ↵ </kbd>
              </span>{/if}
          {/snippet}
        </Button>
        <div id={menuId} role="menu" popover="manual" aria-label={actionsLabel}></div>
      </div>{/if}{#if composeLabel !== undefined}<Button label={composeLabel} value="compose">
        {#snippet labelContent()}
          <span data-part="label">
            {composeLabel}
          </span><span data-part="keys"><kbd>⇥</kbd></span>
        {/snippet}
      </Button>{/if}
  </div>{:else}{@render hintRow()}{/if}
