<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/card-grid.css';
  import {
    cardGrid,
    cardGridProblems,
    cardMoves,
    cardText,
    partId,
    type CardGridItem,
    type CardGridProps,
  } from '@odere-pro/ui-components-kit-core';
  import { chevronLeft16, chevronRight16, dismiss16 } from '@odere-pro/ui-components-kit-icons';
  import { flushSync, type Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { checked } from '../../checked.ts';
  import type { EventProps } from '../../events.ts';
  import { givenProps } from '../../given-props.ts';
  import { rootAttributes } from '../../root-attributes.ts';
  import { whileShown } from '../../while-shown.ts';
  import Button from '../Button/Button.svelte';

  type Own = CardGridProps & EventProps<'CardGrid'> & { card?: Snippet<[CardGridItem]> };
  type Props = Own & Omit<HTMLAttributes<HTMLDivElement>, keyof Own>;

  const uid = $props.id();
  const { card, ...props }: Props = $props();
  const {
    label,
    items,
    arrange,
    earlierLabel,
    laterLabel,
    removeLabel,
    movedText,
    removedText,
    ...attributes
  } = $derived(givenProps(cardGrid.props, checked('CardGrid', props, cardGridProblems)));
  const base = partId('card-grid', 'card', uid);
  const given = $derived(JSON.stringify(items.map(({ value }) => value)));
  let order = $derived(JSON.parse(given) as string[]);
  const cards = $derived(
    order.flatMap((value) => items.find((item) => item.value === value) ?? []),
  );
  const root = $derived(
    rootAttributes(
      {
        class: 'ui-card-grid',
        'data-part': 'root',
        ...(arrange === true
          ? { 'data-ui-card-grid': '', 'data-moved': movedText, 'data-removed': removedText }
          : {}),
      },
      attributes,
    ),
  );
  const bind = (element: HTMLElement) =>
    cardMoves.bindCardGrid(element, (values) => {
      order = values;
      flushSync();
    });
</script>

<div {...root} {@attach arrange === true && whileShown(bind)}>
  <ul role="list" data-part="grid" aria-label={label}>
    {#each cards as item, at (item.value)}<li
        data-part="cell"
        data-value={item.value}
        data-wide={item.wide === true ? '' : undefined}
      >
        {#if arrange === true}<div data-part="tools" role="group" aria-labelledby={`${base}-${at}`}>
            <span id={`${base}-${at}`}>{item.label}</span><Button
              label={cardText(earlierLabel, item.label)}
              iconAlone
              data-part="earlier"
              aria-disabled={at === 0 ? 'true' : undefined}
            >
              {@html chevronLeft16}
            </Button><Button
              label={cardText(laterLabel, item.label)}
              iconAlone
              data-part="later"
              aria-disabled={at === cards.length - 1 ? 'true' : undefined}
            >
              {@html chevronRight16}
            </Button><Button label={cardText(removeLabel, item.label)} iconAlone data-part="remove">
              {@html dismiss16}
            </Button>
          </div>{/if}
        <div data-part="content">{@render card?.(item)}</div>
      </li>{/each}
  </ul>
  {#if arrange === true}<div data-part="place" aria-hidden="true" hidden></div>
    <p class="ui-visually-hidden" role="status" data-part="status"></p>{/if}
</div>
