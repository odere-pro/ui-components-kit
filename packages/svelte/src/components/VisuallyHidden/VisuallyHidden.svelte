<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/visually-hidden.css';
  import {
    visuallyHiddenProblems,
    type VisuallyHiddenProps,
  } from '@odere-pro/ui-components-kit-core';
  import type { HTMLAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';

  type Props = VisuallyHiddenProps &
    Omit<HTMLAttributes<HTMLSpanElement>, keyof VisuallyHiddenProps>;

  const props: Props = $props();
  const { text, ...attributes } = $derived(
    checked('VisuallyHidden', props, visuallyHiddenProblems),
  );
  const root = $derived(rootAttributes({ class: 'ui-visually-hidden' }, attributes));
</script>

<span {...root}>{text}</span>
