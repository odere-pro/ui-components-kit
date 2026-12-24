<script lang="ts">
  import type { LeadProps } from '@odere-pro/core';
  import Frame from '../components/Frame/Frame.svelte';
  import Lead from '../components/Lead/Lead.svelte';

  type Props = { leads: LeadProps[] };

  const { leads }: Props = $props();
</script>

<Frame leftLabel="Site">
  {#each leads as lead, i (i)}<Lead {...lead} />{/each}
</Frame>
