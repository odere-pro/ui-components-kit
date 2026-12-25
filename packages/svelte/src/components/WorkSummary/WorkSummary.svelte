<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/visually-hidden.css';
  import '@odere-pro/ui-components-kit-css/components/work-summary.css';
  import {
    summary,
    workSummary,
    workSummaryItems,
    workSummaryProblems,
    type WorkSummaryProps,
  } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import { chevronRight16 } from '@odere-pro/ui-components-kit-icons';
  import type { HTMLButtonAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import type { EventProps } from '../../events.ts';
  import { whileShown } from '../../while-shown.ts';

  type Props = WorkSummaryProps &
    EventProps<'WorkSummary'> &
    Omit<HTMLButtonAttributes, keyof WorkSummaryProps>;

  const props: Props = $props();
  const { filesRead, filesChanged, commands, duration, texts, label, open, ...attributes } =
    $derived(givenProps(workSummary.props, checked('WorkSummary', props, workSummaryProblems)));
  const items = $derived(workSummaryItems({ filesRead, filesChanged, commands, duration, texts }));
  const root = $derived(
    rootAttributes(
      {
        class: 'ui-work-summary',
        type: 'button',
        'aria-expanded': open === true ? 'true' : 'false',
        'data-ui-summary': '',
      },
      attributes,
    ),
  );
</script>

<button {...root} {@attach whileShown(summary.bindSummary)}>
  {@html chevronRight16}<span>
    {#each items as item, i (i)}{#if i > 0}{' '}<span aria-hidden="true">
          ·
        </span>{' '}{/if}{item}{/each}
  </span>{#if label !== undefined}{' '}<span class="ui-visually-hidden">{label}</span>{/if}
</button>
