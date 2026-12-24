<script lang="ts">
  import CopyButton from '@odere-pro/svelte/CopyButton.svelte';
</script>

<CopyButton
  label="Copy"
  done="Copied"
  error="Select the text"
  errorLabel="Error"
  description="the install command"
>
  <pre><code>pnpm add @odere-pro/svelte</code></pre>
</CopyButton>
