<script lang="ts">
  import { textBulletListLtr16 } from '@odere-pro/ui-components-kit-icons';
  import Card from '../../components/Card/Card.svelte';
  import CardGrid from '../../components/CardGrid/CardGrid.svelte';
  import Link from '../../components/Link/Link.svelte';
  import PageTitle from '../../components/PageTitle/PageTitle.svelte';
  import PartNav from '../../components/PartNav/PartNav.svelte';
  import Popover from '../../components/Popover/Popover.svelte';
  import ProgressBar from '../../components/ProgressBar/ProgressBar.svelte';
  import Toc from '../../components/Toc/Toc.svelte';
  import ApiReferenceContent from '../../compositions/api-reference/ApiReferenceContent.svelte';
  import BudgetChartContent from '../../compositions/budget-chart/BudgetChartContent.svelte';
  import CommandReferenceContent from '../../compositions/command-reference/CommandReferenceContent.svelte';
  import DiagramWithAKeyContent from '../../compositions/diagram-with-a-key/DiagramWithAKeyContent.svelte';
  import QuestionsContent from '../../compositions/questions/QuestionsContent.svelte';
  import StepsWithCommandsContent from '../../compositions/steps-with-commands/StepsWithCommandsContent.svelte';
  import AboutContent from './AboutContent.svelte';
  import CasesContent from './CasesContent.svelte';
  import DocsPart from './DocsPart.svelte';
  import DocsSite from './DocsSite.svelte';
  import { documentHref } from './documents.ts';
  import { partLinks, parts, readers } from './page.ts';

  const start = 'Start';
  const placeTemplate = 'Part {part} of {total}';
</script>

<DocsSite isHome>
  {#snippet nav()}
    <Popover label="Parts" iconAlone class="live-docs-list">
      {#snippet icon()}{@html textBulletListLtr16}{/snippet}
      <PartNav label="Parts of the docs" parts={partLinks} />
    </Popover>
    <p class="live-docs-place">
      <span data-ui-counter data-text={placeTemplate} data-start={start}>{start}</span>
    </p>
    <div class="live-docs-parts"><PartNav label="Parts" parts={partLinks} /></div>
  {/snippet}
  {#snippet foot()}
    <ProgressBar
      class="live-docs-bar"
      label="Read so far"
      value={0}
      text="0%"
      template={'{percent}%'}
      detail={start}
      detailTemplate={placeTemplate}
      detailStart={start}
      variant="dotted"
    />
    <ul class="live-docs-links">
      <li><Link href={documentHref('sent-orders')} label="Documents" /></li>
      <li>
        <Link
          href="https://example.com/store-orders"
          label="Code"
          external
          externalHint="(opens in a new tab)"
        />
      </li>
    </ul>
  {/snippet}
  {#snippet header()}
    <PageTitle
      title="Store orders"
      lead="The docs of the service that each store uses to send its orders."
      tallMesh
    />
  {/snippet}
  <CardGrid label="Start here" items={readers.map(({ value, title }) => ({ value, label: title }))}>
    {#snippet card({ value })}
      {#each readers.filter((reader) => reader.value === value) as { title, text, link } (title)}
        <Card level={2} {title} {text}><Link {...link} /></Card>
      {/each}
    {/snippet}
  </CardGrid>
  <DocsPart id="about"><AboutContent part="1" level={3} /></DocsPart>
  <DocsPart id="set-up"><StepsWithCommandsContent part="2" level={3} /></DocsPart>
  <DocsPart id="architecture"><DiagramWithAKeyContent part="3" level={3} /></DocsPart>
  <DocsPart id="reference">
    <CommandReferenceContent part="4" level={3} />
    <ApiReferenceContent part="4" first={2} level={3} />
  </DocsPart>
  <DocsPart id="faq"><QuestionsContent level={3} /></DocsPart>
  <DocsPart id="results">
    <BudgetChartContent part="6" level={3} />
    <CasesContent part="6" first={3} level={3} />
  </DocsPart>
  {#snippet outline()}
    {#each parts as { number, title, items } (number)}
      <Toc part={number} label={`Sections of ${title}`} {items} />
    {/each}
  {/snippet}
</DocsSite>
