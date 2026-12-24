<script lang="ts">
  import './screens.css';
  import AppNav from '../../../components/AppNav/AppNav.svelte';
  import Callout from '../../../components/Callout/Callout.svelte';
  import DocLayout from '../../../components/DocLayout/DocLayout.svelte';
  import Kicker from '../../../components/Kicker/Kicker.svelte';
  import Part from '../../../components/Part/Part.svelte';
  import Section from '../../../components/Section/Section.svelte';
  import Table from '../../../components/Table/Table.svelte';
  import Toc from '../../../components/Toc/Toc.svelte';
  import { pages } from './app-data.ts';

  const items = pages.map((page) => ({ ...page, current: page.href === '#docs' }));

  const outline = [
    { id: 'write', label: 'Write the task' },
    { id: 'watch', label: 'Watch the run' },
    { id: 'answer', label: 'Answer the agent' },
  ];
</script>

<DocLayout
  kicker="Guide"
  title="Run your first agent"
  leftLabel="Navigation of the guide"
  rightLabel="Outline of the guide"
>
  {#snippet left()}
    <AppNav label="Pages of the guide" appName="Design library" menuLabel="List of pages" {items} />
  {/snippet}
  {#snippet right()}
    <Kicker text="On this page" />
    <Toc label="Sections of the guide" part="1" items={outline} />
  {/snippet}
  <p>
    An agent does 1 task in your repository, and you apply or discard the result. This guide takes
    you from the first task to the first change.
  </p>
  <Part
    id="start"
    number="1"
    kicker="Part 1"
    title="Start a run"
    lead="Write 1 task, then watch the agent."
    level={2}
    class="screen-part"
  >
    <Section id="write" title="Write the task" level={3}>
      <p>
        Say what must be true at the end, not how to do it. "The link check passes 10 times in a
        row" is a good task.
      </p>
    </Section>
    <Section id="watch" title="Watch the run" level={3}>
      <p>The log shows each step. These are the 4 states of an agent.</p>
      <Table
        caption="The states of an agent"
        head={['State', 'What you do']}
        rows={[
          ['Working', 'Nothing'],
          ['Waiting for input', 'Answer the question'],
          ['Error', 'Read the log'],
          ['Done', 'Check the change'],
        ]}
      />
    </Section>
    <Section id="answer" title="Answer the agent" level={3}>
      <p>Read the change before you answer.</p>
      <Callout label="Note"><p>You can undo a change that you applied.</p></Callout>
    </Section>
  </Part>
</DocLayout>
