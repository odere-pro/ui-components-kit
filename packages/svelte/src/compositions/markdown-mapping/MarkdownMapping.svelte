<script lang="ts">
  import '@odere-pro/ui-components-kit-css/theme.css';
  import './markdown-mapping.css';
  import { markdown } from '@odere-pro/ui-components-kit-core';
  import { parseMarkdown, type AddressUse } from '@odere-pro/ui-components-kit-markdown';
  import Button from '../../components/Button/Button.svelte';
  import CopyButton from '../../components/CopyButton/CopyButton.svelte';
  import Kicker from '../../components/Kicker/Kicker.svelte';
  import Markdown from '../../components/Markdown/Markdown.svelte';
  import Toc from '../../components/Toc/Toc.svelte';
  import { assetPath } from '../../test/markdown/asset-path.ts';
  import orderPath from '../../test/markdown/order-path.svg?url&no-inline';
  import { mapping, titleOf, type Mapped, type MappedPart } from './mapping.ts';

  type Props = { part: MappedPart };

  const { texts } = markdown.fixtures.default;
  const resolve = (address: string, use: AddressUse) =>
    use === 'figure' ? assetPath(orderPath) : address;
  const entryOf = (part: MappedPart): Mapped => {
    const found: Mapped | undefined = mapping.find((each) => each.part === part);
    if (found === undefined) throw new Error(`the mapping has no part ${part}`);
    return found;
  };

  const { part }: Props = $props();
  const entry = $derived(entryOf(part));
  const elements = $derived(entry.elements ?? []);
  const by = $derived(entry.by ?? part);
  const tree = $derived(parseMarkdown(entry.source, { resolve }));
</script>

<main class="markdown-mapping">
  <header>
    <Kicker text="Component mapping" />
    <h1>{titleOf(entry)}</h1>
    <p>{entry.note}</p>
    {#if elements.length > 0}<p>
        {elements.length > 1
          ? 'Native elements: '
          : 'Native element: '}{#each elements as name, i (i)}{#if i > 0}{', '}{/if}<code>
            {name}
          </code>{/each}
      </p>{/if}
  </header>
  <div data-pair>
    <div data-source>
      <Kicker text="Markdown" />
      <CopyButton {...texts.copy} description="Markdown">
        <pre><code>{entry.source}</code></pre>
      </CopyButton>
    </div>
    <div data-result>
      <Kicker text={by} />
      {#if entry.toc === true}<Toc part="1" label="On this page" items={tree.sections} />{/if}
      <Markdown {tree} texts={{ ...texts, table: part }} part="1">
        {#snippet slotContent(name)}{#if name === 'orders'}<Button
              label="Show the orders"
            />{/if}{/snippet}
      </Markdown>
    </div>
  </div>
</main>
