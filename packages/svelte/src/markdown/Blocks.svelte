<script lang="ts">
  import { csvTable, headingLink, isShortCell } from '@odere-pro/ui-components-kit-core';
  import { languageClass, type BlockNode } from '@odere-pro/ui-components-kit-markdown';
  import Callout from '../components/Callout/Callout.svelte';
  import CopyButton from '../components/CopyButton/CopyButton.svelte';
  import DataTable from '../components/DataTable/DataTable.svelte';
  import Divider from '../components/Divider/Divider.svelte';
  import Figure from '../components/Figure/Figure.svelte';
  import Link from '../components/Link/Link.svelte';
  import List from '../components/List/List.svelte';
  import Quote from '../components/Quote/Quote.svelte';
  import Table from '../components/Table/Table.svelte';
  import TaskMark from '../list/TaskMark.svelte';
  import Blocks from './Blocks.svelte';
  import Diff from './Diff.svelte';
  import {
    diffWordsOf,
    headingLinkName,
    levelOf,
    numberColumns,
    ownOf,
    tableName,
    type DrawContext,
  } from './draw.ts';
  import Inlines from './Inlines.svelte';

  type Props = { nodes: readonly BlockNode[]; context: DrawContext };

  const { nodes, context }: Props = $props();
  const texts = $derived(context.texts);
  const diffWords = $derived(diffWordsOf(texts));
  const parts = $derived(nodes.map((node) => ({ node, Own: ownOf(node, context) })));
  const num = (numeric: readonly number[], column: number) =>
    numeric.includes(column) ? '' : undefined;
  const short = (text = '') => (isShortCell(text) ? '' : undefined);
</script>

{#snippet code(text: string, language: string, place: string)}<CopyButton
    {...texts.copy}
    description={place}
  >
    <pre><code class={languageClass(language)}>{text}</code></pre>
  </CopyButton>{/snippet}

{#snippet titleLink(id: string, name: string | undefined)}{#if name !== undefined}<Link
      {...headingLink(id, name)}
    />{/if}{/snippet}

{#each parts as { node, Own }, i (i)}{#if Own}{#if node.type === 'quote' || node.type === 'callout'}<Own
        {node}
        {texts}
      >
        <Blocks nodes={node.children} {context} />
      </Own>{:else if 'children' in node}<Own {node} {texts}>
        <Inlines nodes={node.children} {context} />
      </Own>{:else}<Own {node} {texts} />{/if}{:else if node.type === 'heading'}<svelte:element
      this={`h${levelOf(node.level, context)}`}
      id={node.id}
      tabindex="-1"
    >
      <Inlines nodes={node.children} {context} />{@render titleLink(
        node.id,
        headingLinkName(node, context),
      )}
    </svelte:element>{:else if node.type === 'paragraph'}<p>
      <Inlines nodes={node.children} {context} />
    </p>
  {:else if node.type === 'plain'}<Inlines
      nodes={node.children}
      {context}
    />{:else if node.type === 'quote'}<Quote><Blocks nodes={node.children} {context} /></Quote>
  {:else if node.type === 'callout'}<Callout label={node.label} icon={node.icon}>
      <Blocks nodes={node.children} {context} />
    </Callout>{:else if node.type === 'anchor'}<span id={node.id} tabindex="-1"
    ></span>{:else if node.type === 'divider'}<Divider
    />{:else if node.type === 'slot'}{#if context.slotContent}<div data-part="slot">
        {@render context.slotContent(node.name)}
      </div>{/if}{:else if node.type === 'figure'}<Figure
      src={node.src}
      alt={node.alt}
      {...node.caption === '' ? {} : { caption: node.caption }}
    />{:else if node.type === 'codeBlock'}{@render code(
      node.text,
      node.language,
      node.place,
    )}{:else if node.type === 'diff'}{#if diffWords === undefined}{@render code(
        node.text,
        'diff',
        node.place,
      )}{:else}<Diff
        {node}
        copy={texts.copy}
        words={diffWords}
      />{/if}{:else if node.type === 'dataTable'}{#if csvTable.csvProblems(node.csv).length === 0}<DataTable
        csv={node.csv}
        caption={tableName(node, texts)}
        columns={numberColumns(node.csv)}
        captionHidden
      />{:else}{@render code(node.csv, 'csv', node.place)}{/if}{:else if node.type === 'list'}<List
      numbered={node.ordered}
      start={node.start}
      spread={node.spread}
    >
      {#snippet itemsContent()}{#each node.items as { checked, children }, item (item)}{#if checked === undefined}<li>
              <Blocks nodes={children} {context} />
            </li>{:else}<li data-task={checked ? 'done' : 'open'}>
              <TaskMark done={checked} label={checked ? texts.done : texts.open} /><Blocks
                nodes={children}
                {context}
              />
            </li>{/if}{/each}{/snippet}
    </List>{:else if node.type === 'table'}<Table
      caption={tableName(node, texts)}
      captionHidden
      head={node.head.map((cell) => cell.text)}
      rows={node.rows.map((row) => row.map((cell) => cell.text))}
      numeric={node.numeric}
    >
      {#snippet rowsContent()}<thead>
          <tr>
            {#each node.head as cell, column (column)}{#if cell.text === ''}<td>
                  <Inlines nodes={cell.children} {context} />
                </td>{:else}<th scope="col" data-num={num(node.numeric, column)}>
                  <Inlines nodes={cell.children} {context} />
                </th>{/if}{/each}
          </tr>
        </thead>
        <tbody>
          {#each node.rows as row, line (line)}<tr>
              {#each node.head.keys() as column (column)}{#if column === 0}<th
                    scope="row"
                    data-num={num(node.numeric, column)}
                    data-short={short(row[column]?.text)}
                  >
                    <Inlines nodes={row[column]?.children ?? []} {context} />
                  </th>{:else}<td
                    data-num={num(node.numeric, column)}
                    data-short={short(row[column]?.text)}
                  >
                    <Inlines nodes={row[column]?.children ?? []} {context} />
                  </td>{/if}{/each}
            </tr>{/each}
        </tbody>{/snippet}
    </Table>{/if}{/each}
