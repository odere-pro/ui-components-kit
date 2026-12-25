<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/kicker.css';
  import { emptyText, type KickerProps } from '@odere-pro/ui-components-kit-core';
  import type { HTMLAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';

  type Props = KickerProps & Omit<HTMLAttributes<HTMLParagraphElement>, keyof KickerProps>;

  const props: Props = $props();
  const { text, ...attributes } = $derived(
    checked('Kicker', props, (given) => emptyText(given, ['text'])),
  );
  const root = $derived(rootAttributes({ class: 'ui-kicker' }, attributes));
</script>

<p {...root}>{text}</p>
