<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/tooltip.css';
  import { partId, tooltipProblems, type TooltipProps } from '@odere-pro/ui-components-kit-core';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import { whileShown } from '../../while-shown.ts';
  import { bindToControl } from './bind-to-control.ts';

  type Own = TooltipProps & { children?: Snippet };
  type Props = Own & Omit<HTMLAttributes<HTMLSpanElement>, keyof Own>;

  const uid = $props.id();
  const { children, ...props }: Props = $props();
  const { text, ...attributes } = $derived(checked('Tooltip', props, tooltipProblems));
  const root = $derived(
    rootAttributes({ class: 'ui-tooltip', 'data-part': 'root', 'data-ui-tooltip': '' }, attributes),
  );
</script>

<span {...root} {@attach whileShown(bindToControl, children)}>
  {@render children?.()}<span
    id={partId('tooltip', 'text', uid)}
    data-part="text"
    role="tooltip"
    popover="manual"
  >
    {text}
  </span>
</span>
