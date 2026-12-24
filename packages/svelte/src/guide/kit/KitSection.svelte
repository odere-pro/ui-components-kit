<script lang="ts">
  import { untrack, type Snippet } from 'svelte';
  import Section from '../../components/Section/Section.svelte';
  import { addSection } from './page-sections.ts';

  type Props = { id: string; title: string; text?: string; children: Snippet };

  const { id, title, text, children }: Props = $props();
  untrack(() => addSection(id));
</script>

<Section {id} {title}>
  <div class="kit-body">
    {#if text !== undefined}<p>{text}</p>{/if}
    {@render children()}
  </div>
</Section>
