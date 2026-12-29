<script lang="ts">
  import '../shared/content.css';
  import Badge from '../../components/Badge/Badge.svelte';
  import Callout from '../../components/Callout/Callout.svelte';
  import Section from '../../components/Section/Section.svelte';
  import Table from '../../components/Table/Table.svelte';
  import CodeBlock from '../shared/CodeBlock.svelte';
  import { placed, type Place } from '../shared/sections.ts';
  import { answer, call, endpoints, missing, noApi, sections, statusCodes } from './data.ts';

  type Props = Place & { hasApi?: boolean };

  const { hasApi = true, ...place }: Props = $props();
</script>

{#if hasApi}
  <Section {...placed(sections, 'endpoints', place)}>
    <Table caption="Endpoints" captionHidden head={['Endpoint', 'Job', 'Answers']} rows={[]}>
      {#snippet rowsContent()}
        <thead>
          <tr>
            <th scope="col">Endpoint</th>
            <th scope="col">Job</th>
            <th scope="col">Answers</th>
          </tr>
        </thead>
        <tbody>
          {#each endpoints as { method, path, does, codes } (path)}
            <tr>
              <th scope="row" data-short><Badge label={method} />{' '}<code>{path}</code></th>
              <td>{does}</td>
              <td data-short>{codes}</td>
            </tr>
          {/each}
        </tbody>
      {/snippet}
    </Table>
  </Section>
  <Section {...placed(sections, 'example-call', place)}>
    <div class="example-content">
      <p>The call marks order 1042 as sent. The answer has the new state and its time.</p>
      <CodeBlock code={call} />
      <CodeBlock code={answer} />
    </div>
  </Section>
  <Section {...placed(sections, 'status-codes', place)}>
    <Table
      caption="Status codes"
      captionHidden
      head={['Code', 'Meaning', 'What you do']}
      rows={statusCodes}
    />
  </Section>
  <Section {...placed(sections, 'not-in-the-api', place)}>
    <Callout label={missing.label}><p>{missing.text}</p></Callout>
  </Section>
{:else}
  <Section {...placed(sections, 'endpoints', place)}>
    <Callout label={noApi.label}><p>{noApi.text}</p></Callout>
  </Section>
{/if}
