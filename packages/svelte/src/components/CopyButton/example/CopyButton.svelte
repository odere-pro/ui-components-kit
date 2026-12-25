<script lang="ts">
  import CopyButton from '@odere-pro/ui-components-kit-svelte/CopyButton.svelte';
</script>

<CopyButton
  label="Copy"
  done="Copied"
  error="Select the text"
  errorLabel="Error"
  description="the install command"
>
  <pre><code>pnpm add @odere-pro/ui-components-kit-svelte</code></pre>
</CopyButton>
