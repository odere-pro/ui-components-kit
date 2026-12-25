<script lang="ts">
  import '../../kit/copy.css';
  import { copy16 } from '@odere-pro/ui-components-kit-icons';
  import Button from '../../../components/Button/Button.svelte';
  import VisuallyHidden from '../../../components/VisuallyHidden/VisuallyHidden.svelte';
  import { whileShown } from '../../../while-shown.ts';
  import { bindKitTool } from '../../kit/bind.ts';
  import { linesOf } from './role-code.ts';

  type Props = {
    role: string;
    name: string;
  };

  const { role: id, name }: Props = $props();
  const label = $derived(`Copy the 4 lines of ${name}`);
</script>

<div class="kit-copy" data-kit-copy {@attach whileShown(bindKitTool, id)}>
  <Button
    {label}
    data-label={label}
    data-done="Copied"
    data-error="Select the text"
    data-error-label="Error"
    hidden
  >
    {@html copy16}{#snippet labelContent()}
      <span data-ui-copy-label>{label}</span>
    {/snippet}
  </Button>
  <pre hidden>{linesOf(id).join('\n')}</pre>
  <span data-ui-copy-live aria-live="polite"><VisuallyHidden text="" /></span>
</div>
