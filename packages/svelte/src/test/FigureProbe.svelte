<script lang="ts">
  import type { FigureProps } from '@odere-pro/ui-components-kit-core';
  import Figure from '../components/Figure/Figure.svelte';

  const { turn = 1, ...props }: FigureProps & { turn?: number } = $props();
</script>

<Figure {...props}>
  <svg role="img" aria-labelledby="steps-title" viewBox="0 0 160 99">
    <title id="steps-title">Step {turn}</title>
  </svg>
</Figure>
