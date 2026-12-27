<script lang="ts">
  import { copyButton } from '@odere-pro/ui-components-kit-core';
  import CopyButton from '../components/CopyButton/CopyButton.svelte';

  type Props = { code?: string; turn?: number };

  const { code, turn }: Props = $props();
</script>

<CopyButton {...copyButton.fixtures.default}>
  {#if code !== undefined}{#key turn}<pre>{code}</pre>{/key}{/if}
</CopyButton>
