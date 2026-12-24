<script lang="ts">
  import './words.css';
  import { wordsOf, type WordId } from './words.ts';

  type Props = { terms?: readonly WordId[] };

  const { terms }: Props = $props();
  const entries = $derived(wordsOf(terms));
</script>

<dl class="kit-words">
  {#each entries as { term, meaning } (term)}<div>
      <dt>{term}</dt>
      <dd>{meaning}</dd>
    </div>{/each}
</dl>
