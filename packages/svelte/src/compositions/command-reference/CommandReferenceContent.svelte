<script lang="ts">
  import '../shared/content.css';
  import FilterBar from '../../components/FilterBar/FilterBar.svelte';
  import InlineCommand from '../../components/InlineCommand/InlineCommand.svelte';
  import Section from '../../components/Section/Section.svelte';
  import Table from '../../components/Table/Table.svelte';
  import { copyTexts } from '../shared/code.ts';
  import { placed, type Place } from '../shared/sections.ts';
  import { commands, filterBar, groupLabel, rowId, sections } from './data.ts';

  const place: Place = $props();
</script>

<Section {...placed(sections, 'commands', place)}>
  <div class="example-content">
    <p>Press a command to copy it. Run it in the folder of the project.</p>
    <FilterBar {...filterBar} />
    <Table id={filterBar.table} caption="Commands" head={['Command', 'Job', 'Group']} rows={[]}>
      {#snippet rowsContent()}
        <thead>
          <tr>
            <th scope="col">Command</th>
            <th scope="col">Job</th>
            <th scope="col">Group</th>
          </tr>
        </thead>
        <tbody>
          {#each commands as { command, task, group } (command)}
            <tr id={rowId(command)} data-values={group}>
              <th scope="row" data-short><InlineCommand {...copyTexts} {command} /></th>
              <td>{task}</td>
              <td data-short>{groupLabel(group)}</td>
            </tr>
          {/each}
        </tbody>
      {/snippet}
    </Table>
  </div>
</Section>
