<script lang="ts">
  import type { LeadProps } from '@odere-pro/ui-components-kit-core';
  import Frame from '../../Frame/Frame.svelte';
  import Lead from '../Lead.svelte';

  type Props = { leads: LeadProps[] };

  const { leads }: Props = $props();
</script>

<Frame leftLabel="Site">
  {#each leads as lead, i (i)}<Lead {...lead} />{/each}
</Frame>
