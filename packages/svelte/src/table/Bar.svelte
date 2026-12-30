<script lang="ts">
  import type { BarListBar } from '@odere-pro/ui-components-kit-core';

  type Props = { bar: BarListBar | undefined };

  const { bar }: Props = $props();
</script>

<svg data-part="bar" aria-hidden="true" focusable="false">
  {#if bar}{#if bar.hasTrack}<rect width="100%" height="100%"></rect>{/if}<rect
      width={bar.fill}
      height="100%"
    ></rect>{/if}
</svg>
