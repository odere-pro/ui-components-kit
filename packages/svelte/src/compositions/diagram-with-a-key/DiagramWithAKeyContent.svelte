<script lang="ts">
  import '../shared/content.css';
  import './diagram.css';
  import Figure from '../../components/Figure/Figure.svelte';
  import Link from '../../components/Link/Link.svelte';
  import Section from '../../components/Section/Section.svelte';
  import Table from '../../components/Table/Table.svelte';
  import { placed, type Place } from '../shared/sections.ts';
  import { boxes, caption, drawing, sections } from './data.ts';

  const place: Place = $props();
</script>

<Section {...placed(sections, 'parts-of-the-service', place)}>
  <div class="example-content">
    <p>An order goes from the website to the database through 1 part only, the Orders API.</p>
    <Figure {caption} openLabel="Open large" closeLabel="Close" wide>{@html drawing}</Figure>
    <Table caption="Key of the drawing" head={['Part', 'Job']} rows={[]}>
      {#snippet rowsContent()}
        <thead>
          <tr>
            <th scope="col">Part</th>
            <th scope="col">Job</th>
          </tr>
        </thead>
        <tbody>
          {#each boxes as { id, name, does } (id)}
            <tr>
              <th scope="row" data-short><Link href={`#${id}`} label={name} /></th>
              <td>{does}</td>
            </tr>
          {/each}
        </tbody>
      {/snippet}
    </Table>
  </div>
</Section>
{#each boxes as { id, text } (id)}
  <Section {...placed(sections, id, place)}><p>{text}</p></Section>
{/each}
