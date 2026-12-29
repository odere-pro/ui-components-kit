<script lang="ts">
  import AgentAura from '../../AgentAura/AgentAura.svelte';
  import Button from '../../Button/Button.svelte';
  import Table from '../Table.svelte';
  import { agentRows, agentTable } from './agent-rows.ts';
</script>

<div data-story-page style="padding: 21px">
  <Table {...agentTable}>
    {#snippet rowsContent()}
      <thead>
        <tr>
          {#each agentTable.head as text (text)}<th scope="col">{text}</th>{/each}
        </tr>
      </thead>
      <tbody>
        {#each agentRows as { first, name, last } (name)}
          <tr>
            <td>
              <AgentAura stateLabel={`agent-2 reads ${name}`} working={first}>
                <Button label="Read" />
              </AgentAura>
            </td>
            <th scope="row" data-short="">{name}</th>
            <td>
              <AgentAura stateLabel={`agent-2 packs ${name}`} working={last}>
                <Button label="Pack" />
              </AgentAura>
            </td>
          </tr>
        {/each}
      </tbody>
    {/snippet}
  </Table>
  <p>14 orders wait.</p>
</div>
