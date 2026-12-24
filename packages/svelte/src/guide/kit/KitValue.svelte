<script lang="ts">
  import './value.css';
  import { pathOf, pixelsOf } from './tokens.ts';

  type Props = { size: string; named?: boolean };

  const { size, named = false }: Props = $props();
</script>

<span class="kit-value">
  {pixelsOf(size)}{' px'}{#if named}{' '}<code>{pathOf(size)}</code>{/if}
</span>
