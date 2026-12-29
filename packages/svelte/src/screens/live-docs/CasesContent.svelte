<script lang="ts">
  import Badge from '../../components/Badge/Badge.svelte';
  import Button from '../../components/Button/Button.svelte';
  import FilterBar from '../../components/FilterBar/FilterBar.svelte';
  import Section from '../../components/Section/Section.svelte';
  import Table from '../../components/Table/Table.svelte';
  import { placed, type Place } from '../../compositions/shared/sections.ts';
  import { caseId, cases, checkLabel, filterBar, resultOf, sections } from './cases.ts';

  const place: Place = $props();
  const rows = cases.map((one) => ({ ...one, result: resultOf(one) }));
  const head = ['Case', 'Order', 'Check', 'Result'];
</script>

<Section {...placed(sections, 'test-cases', place)}>
  <div class="example-content">
    <p>Press a row to see what the test expected and what it found.</p>
    <FilterBar {...filterBar} />
    <Table id={filterBar.table} caption="Test cases" {head} rows={[]}>
      {#snippet rowsContent()}
        <thead>
          <tr>
            {#each head as name (name)}<th scope="col">{name}</th>{/each}
          </tr>
        </thead>
        <tbody data-closed-label="Details closed" data-open-label="Details open">
          {#each rows as { result, ...one } (one.name)}
            <tr id={caseId(one.name)} data-values={`${result.value} ${one.check}`}>
              <th scope="row" data-short>{one.name}</th>
              <td>{one.order}</td>
              <td data-short>{checkLabel(one.check)}</td>
              <td data-short><Badge label={result.label} tone={result.tone} /></td>
            </tr>
            <tr data-part="detail-row">
              <td colspan="4">
                <h4>{`Case ${one.name}`}</h4>
                <p>{`Expected: ${one.expected}. Found: ${one.found}.`}</p>
                <Button label="Close" data-value="dismiss" />
              </td>
            </tr>
          {/each}
        </tbody>
      {/snippet}
    </Table>
  </div>
</Section>
