<script lang="ts">
  import type { Snippet } from 'svelte';
  import Part from '../../components/Part/Part.svelte';
  import PartEnd from '../../components/PartEnd/PartEnd.svelte';
  import PartMenu from '../../components/PartMenu/PartMenu.svelte';
  import { endOf, part, type PartId } from './page.ts';

  type Props = { id: PartId; children: Snippet };

  const { id, children }: Props = $props();
  const { number, title, items } = $derived(part(id));
</script>

<Part {id} {number} kicker="" {title} showNumber level={2}>
  <PartMenu label="In this part" navLabel={`In this part: ${title}`} {items} />
  {@render children()}
  <PartEnd {...endOf(id)} />
</Part>
