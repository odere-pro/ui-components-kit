<script lang="ts">
  import './copy.css';
  import { copy16 } from '@odere-pro/ui-components-kit-icons';
  import type { Snippet } from 'svelte';
  import Button from '../../components/Button/Button.svelte';
  import VisuallyHidden from '../../components/VisuallyHidden/VisuallyHidden.svelte';
  import { whileShown } from '../../while-shown.ts';
  import { bindKitTool } from './bind.ts';

  type Props = { value: string; label: string; children?: Snippet };

  const { value, label, children }: Props = $props();
</script>

<div class="kit-copy" data-kit-copy {@attach whileShown(bindKitTool, value)}>
  <Button
    label={`${label} ${value}`}
    data-label={value}
    data-done="Copied"
    data-error="Select the text"
    data-error-label="Error"
    hidden
  >
    {#if children}{@render children()}{:else}{@html copy16}{/if}
    {#snippet labelContent()}<VisuallyHidden text={label} /><span data-ui-copy-label>
        {value}
      </span>{/snippet}
  </Button>
  <pre hidden>{value}</pre>
  <span data-ui-copy-live aria-live="polite"><VisuallyHidden text="" /></span>
</div>
