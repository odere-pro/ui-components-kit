<script lang="ts">
  import type { PagerProps } from '@odere-pro/ui-components-kit-core';
  import Pager from '../Pager.svelte';

  type Props = PagerProps & { ranges?: string[] };

  const { ranges = [], page, range, ...pager }: Props = $props();
  let chosen = $state<number>();
  const shown = $derived(chosen ?? page);
</script>

<div data-pager-page>
  <Pager
    {...pager}
    page={shown}
    range={ranges[shown - 1] ?? range}
    onchangePage={(event) => {
      if (ranges.length > 0) chosen = event.detail.page;
    }}
  />
</div>
