<script lang="ts">
  import { markdown } from '@odere-pro/ui-components-kit-core';
  import { parseMarkdown } from '@odere-pro/ui-components-kit-markdown';
  import AppNav from '../../components/AppNav/AppNav.svelte';
  import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs.svelte';
  import Markdown from '../../components/Markdown/Markdown.svelte';
  import Toc from '../../components/Toc/Toc.svelte';
  import DocsSite from './DocsSite.svelte';
  import { documentLinks, documentOf, homeHref, type DocumentName } from './documents.ts';

  type Props = { name: DocumentName };

  const { name }: Props = $props();
  const { label, text } = $derived(documentOf(name));
  const tree = $derived(parseMarkdown(text));
  const texts = { ...markdown.fixtures.default.texts, headingLink: 'Link to {heading}' };
</script>

<DocsSite isHome={false}>
  {#snippet nav()}
    <AppNav label="Documents" menuLabel="List of documents" items={documentLinks(name)} />
  {/snippet}
  <Breadcrumbs label="Path" items={[{ label: 'Store orders docs', href: homeHref }, { label }]} />
  <Markdown id="document" {tree} {texts} part="1" />
  {#snippet outline()}
    <Toc part="1" label={`Sections of ${label}`} items={tree.sections} />
  {/snippet}
</DocsSite>
