<script lang="ts">
  import './code-block.css';
  import CopyButton from '../../../components/CopyButton/CopyButton.svelte';
  import { shownCode } from './shown-code.ts';

  type Props = {
    code: string;
    what: string;
    file?: string;
  };

  const { code, what, file }: Props = $props();
</script>

{#if file !== undefined}<p><code>{file}</code></p>{/if}
<CopyButton
  label="Copy"
  done="Copied"
  error="Select the text"
  errorLabel="Error"
  description={what}
>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <pre class="code-block" role="group" tabindex="0" aria-label={what}><code>{shownCode(code)}</code
    ></pre>
</CopyButton>
