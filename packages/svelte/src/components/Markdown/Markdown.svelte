<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/markdown.css';
  import {
    markdown,
    markdownProblems,
    type MarkdownProps,
  } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import {
    groupSections,
    parseMarkdown,
    type MarkdownOptions,
    type MarkdownTree,
  } from '@odere-pro/ui-components-kit-markdown';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import Blocks from '../../markdown/Blocks.svelte';
  import {
    freePrefix,
    headingLinkName,
    sourceProblems,
    withoutTitle,
    type MarkdownComponents,
  } from '../../markdown/draw.ts';
  import Inlines from '../../markdown/Inlines.svelte';
  import { joinPage } from '../../markdown/page-ids.ts';
  import Link from '../Link/Link.svelte';
  import List from '../List/List.svelte';
  import Section from '../Section/Section.svelte';

  type Own = MarkdownProps & {
    tree?: MarkdownTree;
    resolve?: MarkdownOptions['resolve'];
    components?: MarkdownComponents;
    slotContent?: Snippet<[string]>;
  };
  type Props = Own & Omit<HTMLAttributes<HTMLElement>, keyof Own>;

  const props: Props = $props();
  const {
    text = '',
    tree,
    texts,
    part,
    omitTitle,
    level = 1,
    idPrefix,
    figureHosts,
    resolve,
    components = {},
    slotContent,
    ...attributes
  } = $derived(
    checked('Markdown', givenProps(markdown.props, props), (given) => [
      ...markdownProblems(given),
      ...sourceProblems(given),
    ]),
  );
  const options = $derived({ idPrefix, figureHosts, resolve });
  const plain = $derived(tree ?? parseMarkdown(text, options));
  const page = joinPage(() => (tree === undefined ? read.ids : []));
  $effect.pre(() => page.leave);
  const prefix = $derived(
    tree === undefined ? freePrefix(text, options, plain.ids, page.usedBefore()) : (idPrefix ?? ''),
  );
  const read = $derived(
    prefix === (idPrefix ?? '') ? plain : parseMarkdown(text, { ...options, idPrefix: prefix }),
  );
  const context = $derived({ texts, components, slotContent, level });
  const blocks = $derived(omitTitle === true ? withoutTitle(read) : read.children);
  const groups = $derived(
    components.heading === undefined ? groupSections(blocks) : [{ children: [...blocks] }],
  );
  const title = $derived(blocks.find((node) => node.type === 'heading' && node.level === 1));
  const root = $derived(
    rootAttributes(
      {
        class: 'ui-markdown',
        tabindex: part === undefined ? undefined : -1,
        'data-part': part,
        'aria-labelledby': title?.type === 'heading' ? title.id : undefined,
        'aria-label': title === undefined && read.title !== '' ? read.title : undefined,
      },
      attributes,
    ),
  );
</script>

<article {...root}>
  {#each groups as { heading, children }, i (i)}{#if heading === undefined}<Blocks
        nodes={children}
        {context}
      />{:else}<Section
        id={heading.id}
        title={heading.label}
        level={level === 1 ? 2 : 3}
        linkLabel={headingLinkName(heading, context)}
      >
        {#snippet titleContent()}<Inlines nodes={heading.children} {context} />{/snippet}<Blocks
          nodes={children}
          {context}
        />
      </Section>{/if}{/each}{#if read.notes.length > 0}<div
      role="group"
      aria-label={texts.footnotes}
    >
      <List numbered>
        {#snippet itemsContent()}{#each read.notes as note, place (place)}<li
              id={note.id}
              tabindex="-1"
            >
              <Blocks nodes={note.children} {context} />
              <p>
                {#each note.back as id, index (index)}{#if index > 0}{' '}{/if}<Link
                    href={`#${id}`}
                    label={index === 0 ? texts.back : `${texts.back} ${index + 1}`}
                  />{/each}
              </p>
            </li>{/each}{/snippet}
      </List>
    </div>{/if}
</article>
