<script lang="ts">
  import '@odere-pro/ui-components-kit-css/theme.css';
  import { mode, sideColumns } from '@odere-pro/ui-components-kit-core';
  import Button from '@odere-pro/ui-components-kit-svelte/Button.svelte';
  import Card from '@odere-pro/ui-components-kit-svelte/Card.svelte';
  import CardGrid from '@odere-pro/ui-components-kit-svelte/CardGrid.svelte';
  import Frame from '@odere-pro/ui-components-kit-svelte/Frame.svelte';
  import InlineCommand from '@odere-pro/ui-components-kit-svelte/InlineCommand.svelte';
  import Link from '@odere-pro/ui-components-kit-svelte/Link.svelte';
  import ModeSwitch from '@odere-pro/ui-components-kit-svelte/ModeSwitch.svelte';
  import PageFoot from '@odere-pro/ui-components-kit-svelte/PageFoot.svelte';
  import PageTitle from '@odere-pro/ui-components-kit-svelte/PageTitle.svelte';
  import Part from '@odere-pro/ui-components-kit-svelte/Part.svelte';
  import PartEnd from '@odere-pro/ui-components-kit-svelte/PartEnd.svelte';
  import PartMenu from '@odere-pro/ui-components-kit-svelte/PartMenu.svelte';
  import PartNav from '@odere-pro/ui-components-kit-svelte/PartNav.svelte';
  import ProgressBar from '@odere-pro/ui-components-kit-svelte/ProgressBar.svelte';
  import SearchDialog from '@odere-pro/ui-components-kit-svelte/SearchDialog.svelte';
  import Section from '@odere-pro/ui-components-kit-svelte/Section.svelte';
  import Toc from '@odere-pro/ui-components-kit-svelte/Toc.svelte';

  type Entry = { id: string; title: string; text: string; command?: string };
  type Topic = { id: string; number: string; title: string; time: string; sections: Entry[] };

  const facts: Topic[] = [
    {
      id: 'about',
      number: '1',
      title: 'About the service',
      time: '2 min',
      sections: [
        { id: 'job', title: 'What it does', text: 'Each store sends its orders with it.' },
        {
          id: 'late',
          title: 'A late order',
          text: 'The service shows the order in red after 2 h.',
        },
      ],
    },
    {
      id: 'set-up',
      number: '2',
      title: 'Set up',
      time: '4 min',
      sections: [
        {
          id: 'install',
          title: 'Install',
          text: 'Get the packages first.',
          command: 'make install',
        },
        {
          id: 'tests',
          title: 'Run the tests',
          text: 'All tests end in 1 min.',
          command: 'make test',
        },
      ],
    },
  ];

  const parts = facts.map((part, i) => {
    const sections = part.sections.map((section, at) => ({
      ...section,
      number: `${part.number}.${String(at + 1)}`,
    }));
    const [before, after] = [facts[i - 1], facts[i + 1]];
    return {
      ...part,
      sections,
      items: sections.map(({ id, number, title }) => ({ id, number, label: title })),
      previous: before && { href: `#${before.id}`, label: `Previous: ${before.title}` },
      next: after && { href: `#${after.id}`, label: `Next: ${after.title}` },
    };
  });

  const readers = [
    { value: 'store', label: 'I work in a store' },
    { value: 'developer', label: 'I build the service' },
  ];

  const starts: Record<string, { text: string; href: string; link: string }> = {
    store: { text: 'Find what to do with a late order.', href: '#about', link: 'Read part 1' },
    developer: { text: 'Start it in 2 steps.', href: '#set-up', link: 'Go to part 2' },
  };

  const dialog = {
    label: 'Search the docs',
    fieldLabel: 'Search sections and commands',
    closeLabel: 'Close the search',
    resultsLabel: 'Results',
    count: 'Results: {shown}',
    emptyText: 'Nothing matches. Try a command or the title of a section.',
    controlKey: 'Ctrl',
    omitButton: true,
    groups: parts.map(({ title, sections }) => ({
      label: title,
      items: sections.map(({ id, number, title: name, command }) => ({
        label: `${number} ${name}`,
        href: `#${id}`,
        ...(command === undefined ? {} : { context: command }),
      })),
    })),
  };

  const opener = { 'data-ui-search-open': 'docs-search', 'aria-haspopup': 'dialog' } as const;

  const version = {
    text: 'Built from commit {version} of {date}',
    label: 'a1b2c3d',
    href: 'https://example.com/store-orders/commit/a1b2c3d',
    date: '2026-12-28',
  };

  const copy = {
    label: 'Copy',
    done: 'Copied',
    error: 'Select the text and copy it.',
    errorLabel: 'Error',
  };
</script>

<svelte:head>
  <title>Store orders docs</title>
  {@html `<script>${mode.prePaint}</script>`}
  {@html `<script>${sideColumns.prePaint}</script>`}
</svelte:head>

<Frame
  leftLabel="Site"
  rightLabel="On this page"
  skipLabel="Skip to the content"
  sideControls
  rightWideOnly
>
  {#snippet left()}
    <Button label="Search" {...opener} />
    <PartNav
      label="Parts"
      parts={parts.map(({ id, number, title, time }) => ({ id, number, label: title, time }))}
    />
    <ProgressBar
      label="Read so far"
      value={0}
      text="0%"
      template={'{percent}%'}
      detail="Start"
      detailStart="Start"
      detailTemplate={'Part {part} of {total}'}
      variant="dotted"
    />
    <ModeSwitch label="Dark mode" />
  {/snippet}
  {#snippet header()}
    <PageTitle
      title="Store orders"
      lead="The docs of the service that each store uses to send its orders."
      tallMesh
    />
  {/snippet}
  <Button label="Search the docs" {...opener} />
  <SearchDialog id="docs-search" {...dialog} />
  <CardGrid label="Start here" items={readers}>
    {#snippet card({ value, label })}
      <Card level={2} title={label} text={starts[value]?.text}>
        <Link href={starts[value]?.href ?? ''} label={starts[value]?.link ?? ''} />
      </Card>
    {/snippet}
  </CardGrid>
  {#each parts as { id, number, title, sections, items, previous, next } (id)}
    <Part {id} {number} kicker="" {title} showNumber level={2}>
      <PartMenu label="In this part" navLabel={`In this part: ${title}`} {items} />
      {#each sections as { command, text, ...section } (section.id)}
        <Section
          id={section.id}
          number={section.number}
          title={section.title}
          level={3}
          linkLabel={`Link to ${section.title}`}
        >
          <p>
            {text}
            {#if command !== undefined}<InlineCommand {command} {...copy} />{/if}
          </p>
        </Section>
      {/each}
      <PartEnd label={`After: ${title}`} {previous} {next} />
    </Part>
  {/each}
  <PageFoot name="Store orders docs" {version} topLabel="Back to top" topHref="#main" />
  {#snippet right()}
    {#each parts as { id, number, title, items } (id)}
      <Toc part={number} label={`Sections of ${title}`} {items} />
    {/each}
  {/snippet}
</Frame>
