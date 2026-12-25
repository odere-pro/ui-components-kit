<script lang="ts">
  import '@odere-pro/ui-components-kit-css/theme.css';
  import { markdown } from '@odere-pro/ui-components-kit-core';
  import { parseMarkdown } from '@odere-pro/ui-components-kit-markdown';
  import DocLayout from '../../components/DocLayout/DocLayout.svelte';
  import Markdown from '../../components/Markdown/Markdown.svelte';
  import PartNav from '../../components/PartNav/PartNav.svelte';
  import Toc from '../../components/Toc/Toc.svelte';
  import article from './article.md?raw';

  const { texts } = markdown.fixtures.default;
  const tree = parseMarkdown(article);
  const kicker = /^kicker: (.+)$/m.exec(tree.frontMatter)?.[1];
</script>

<DocLayout
  title={tree.title}
  {...kicker === undefined ? {} : { kicker }}
  leftLabel="Handbook"
  rightLabel="On this page"
>
  {#snippet left()}<PartNav
      label="Parts"
      parts={[{ number: '1', id: 'article', label: tree.title }]}
    />{/snippet}
  {#snippet right()}<Toc part="1" label="On this page" items={tree.sections} />{/snippet}
  <Markdown id="article" {tree} {texts} part="1" omitTitle />
</DocLayout>
