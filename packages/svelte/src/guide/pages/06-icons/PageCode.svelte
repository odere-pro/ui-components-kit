<script lang="ts">
  import CopyButton from '../../../components/CopyButton/CopyButton.svelte';

  type Props = {
    code: string;
    what: string;
  };

  const { code, what }: Props = $props();
  const texts = {
    label: 'Copy',
    done: 'Copied',
    error: 'Select the text',
    errorLabel: 'Error',
  };
</script>

<CopyButton {...texts} description={what}><pre><code>{code}</code></pre></CopyButton>
