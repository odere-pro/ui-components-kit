<script lang="ts">
  import CopyButton from '../../components/CopyButton/CopyButton.svelte';
  import { copyTexts, type Code } from './code.ts';

  type Props = { code: Code };

  const { code }: Props = $props();
</script>

<CopyButton {...copyTexts} language={code.language} description={code.description}>
  <pre><code
      >{#each code.pieces as [text, mark], i (i)}<span data-code={mark}>{text}</span>{/each}</code
    ></pre>
</CopyButton>
