<script lang="ts">
  import { rootAttributes } from '../../root-attributes.ts';
  import '@odere-pro/css/components/divider.css';
  import { type DividerProps } from '@odere-pro/core';
  import type { HTMLAttributes } from 'svelte/elements';

  type Props = DividerProps & HTMLAttributes<HTMLHRElement>;

  const props: Props = $props();
  const root = $derived(rootAttributes({ class: 'ui-divider' }, { ...props }));
</script>

<hr {...root} />
