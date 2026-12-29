<script lang="ts">
  import '../shared/content.css';
  import Callout from '../../components/Callout/Callout.svelte';
  import InlineCommand from '../../components/InlineCommand/InlineCommand.svelte';
  import List from '../../components/List/List.svelte';
  import Section from '../../components/Section/Section.svelte';
  import Table from '../../components/Table/Table.svelte';
  import CodeBlock from '../shared/CodeBlock.svelte';
  import { copyTexts } from '../shared/code.ts';
  import { placed, type Place } from '../shared/sections.ts';
  import { answer, call, otherPort, sections, steps, tools, warning } from './data.ts';

  const place: Place = $props();
</script>

<Section {...placed(sections, 'install', place)}>
  <div class="example-content">
    <Table caption="The tools that you need" head={['Tool', 'Version', 'Job']} rows={tools} />
    <List numbered spread>
      {#snippet itemsContent()}
        {#each steps as { text, command, code } (text)}
          <li>
            <p>
              {text}{#if command !== undefined}{' '}<InlineCommand {...copyTexts} {command} />{/if}
            </p>
            {#if code}<CodeBlock {code} />{/if}
          </li>
        {/each}
      {/snippet}
    </List>
    <Callout label={warning.label} icon="warning"><p>{warning.text}</p></Callout>
  </div>
</Section>
<Section {...placed(sections, 'check-the-run', place)}>
  <div class="example-content">
    <p>Ask the service for its state. The answer has the state and the count of the orders.</p>
    <CodeBlock code={call} />
    <CodeBlock code={answer} />
    <p>
      If a different program uses port 8080, start with a different port:{' '}<InlineCommand
        {...copyTexts}
        command={otherPort}
      />
    </p>
  </div>
</Section>
