<script lang="ts">
  import './markdown/by-hand.css';
  import { markdown } from '@odere-pro/ui-components-kit-core';
  import { parseMarkdown } from '@odere-pro/ui-components-kit-markdown';
  import Callout from '../components/Callout/Callout.svelte';
  import CopyButton from '../components/CopyButton/CopyButton.svelte';
  import DocLayout from '../components/DocLayout/DocLayout.svelte';
  import Link from '../components/Link/Link.svelte';
  import List from '../components/List/List.svelte';
  import Markdown from '../components/Markdown/Markdown.svelte';
  import PartNav from '../components/PartNav/PartNav.svelte';
  import Section from '../components/Section/Section.svelte';
  import Table from '../components/Table/Table.svelte';
  import Toc from '../components/Toc/Toc.svelte';

  type Props = { byHand: boolean };

  const { byHand }: Props = $props();
  const { texts } = markdown.fixtures.default;
  const text = `# The page

First paragraph of the text with a [link](#third).

Second paragraph.

## First

Paragraph one.

Paragraph two.

- Item one
- Item two

| A | B |
|---|---|
| 1 | 2 |

> [!NOTE]
> A callout.

\`\`\`bash
make check
\`\`\`

Paragraph three.

## Second

Text.

### Inner

Inner text.

## Third

Text with a [link](#first) and [inner](#inner).

Last paragraph [end](/end).
${'\n\nMore text.'.repeat(30)}
`;
  const tree = parseMarkdown(text);
</script>

<DocLayout title="The page" leftLabel="Guide" rightLabel="Outline">
  {#snippet left()}<div>
      <PartNav label="Parts" parts={[{ number: '1', id: 'p1', label: 'One' }]} />
    </div>{/snippet}
  {#snippet right()}<Toc part="1" label="On this page" items={tree.sections} />{/snippet}
  {#if !byHand}<Markdown id="p1" {tree} {texts} part="1" omitTitle />{:else}<section
      class="ui-part page-by-hand"
      id="p1"
      tabindex="-1"
      data-part="1"
    >
      <p>First paragraph of the text with a <Link href="#third" label="link" />.</p>
      <p>Second paragraph.</p>
      <Section id="first" title="First">
        <p>Paragraph one.</p>
        <p>Paragraph two.</p>
        <List items={[{ text: 'Item one' }, { text: 'Item two' }]} />
        <Table caption="First" captionHidden head={['A', 'B']} rows={[['1', '2']]} />
        <Callout label="Note"><p>A callout.</p></Callout>
        <CopyButton {...texts.copy} description="First">
          <pre><code>make check</code></pre>
        </CopyButton>
        <p>Paragraph three.</p>
      </Section>
      <Section id="second" title="Second">
        <p>Text.</p>
        <h3 id="inner">Inner</h3>
        <p>Inner text.</p>
      </Section>
      <Section id="third" title="Third">
        <p>
          Text with a <Link href="#first" label="link" /> and <Link href="#inner" label="inner" />.
        </p>
        <p>Last paragraph <Link href="/end" label="end" />.</p>
        {#each { length: 30 }, i (i)}<p>More text.</p>{/each}
      </Section>
    </section>{/if}
</DocLayout>
