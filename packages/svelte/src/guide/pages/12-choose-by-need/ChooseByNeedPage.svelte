<script lang="ts">
  import Link from '../../../components/Link/Link.svelte';
  import Table from '../../../components/Table/Table.svelte';
  import {
    chooseGroups,
    chooseHead,
  } from '@odere-pro/ui-components-kit-test-kit/choose-by-need.ts';
  import KitPage from '../../kit/KitPage.svelte';
  import KitSection from '../../kit/KitSection.svelte';
</script>

<KitPage
  title="Choose by need"
  goal="This page helps you to find the component for a need. Start from what the user wants to do, not from a name. Each name opens the stories of the component."
  words={['agent', 'component', 'part', 'section']}
  sections={chooseGroups.map(({ id, title }) => ({ id, title }))}
>
  {#each chooseGroups as { id, title, rows } (id)}
    <KitSection {id} {title}>
      <Table
        head={chooseHead}
        rows={rows.map(({ need, use, apart }) => [need, use, apart])}
        caption={title}
        captionHidden
      >
        {#snippet rowsContent()}
          <thead>
            <tr>
              {#each chooseHead as name (name)}<th scope="col">{name}</th>{/each}
            </tr>
          </thead>
          <tbody>
            {#each rows as { need, use, apart, href } (need)}
              <tr>
                <th scope="row">{need}</th>
                <td><Link {href} label={use} /></td>
                <td>{apart}</td>
              </tr>
            {/each}
          </tbody>
        {/snippet}
      </Table>
    </KitSection>
  {/each}
</KitPage>
