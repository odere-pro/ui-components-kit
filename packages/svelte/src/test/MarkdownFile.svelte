<script lang="ts">
  import './markdown/file.css';
  import { markdown } from '@odere-pro/ui-components-kit-core';
  import { parseMarkdown, type AddressUse } from '@odere-pro/ui-components-kit-markdown';
  import CopyButton from '../components/CopyButton/CopyButton.svelte';
  import DocLayout from '../components/DocLayout/DocLayout.svelte';
  import Kicker from '../components/Kicker/Kicker.svelte';
  import Link from '../components/Link/Link.svelte';
  import Markdown from '../components/Markdown/Markdown.svelte';
  import Table from '../components/Table/Table.svelte';
  import Toc from '../components/Toc/Toc.svelte';
  import { assetPath } from './markdown/asset-path.ts';
  import { foundIn } from './markdown/found.ts';
  import complex from './markdown/complex.md?raw';
  import medium from './markdown/medium.md?raw';
  import orderPath from './markdown/order-path.svg?url&no-inline';
  import simple from './markdown/simple.md?raw';

  type Props = { file: 'simple' | 'medium' | 'complex' };

  const files = { simple, medium, complex };
  const { texts } = markdown.fixtures.default;
  const storyOf = (name: string) => `?id=components-markdown-files--${name}&viewMode=story`;
  const resolve = (address: string, use: AddressUse) =>
    use === 'figure' ? assetPath(orderPath) : storyOf(address.replace('.md', ''));

  const { file }: Props = $props();
  const text = $derived(files[file]);
  const tree = $derived(parseMarkdown(text, { resolve }));
  const kicker = $derived(/^kicker: (.+)$/m.exec(tree.frontMatter)?.[1]);
</script>

{#snippet toc()}<Toc part="1" label="On this page" items={tree.sections} />{/snippet}

<div class="markdown-file-steps">
  <div>
    <Kicker text={`1. The file ${file}.md`} />
    <CopyButton {...texts.copy} description={`${file}.md`}>
      <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
      <pre tabindex="0"><code>{text}</code></pre>
    </CopyButton>
  </div>
  <div>
    <Kicker text="2. What the parser found" />
    <Table
      caption="Each part of the file and what draws it"
      head={['Part', 'Drawn by', 'Count']}
      rows={foundIn(tree)}
      numeric={[2]}
    />
  </div>
</div>
<div class="markdown-file-page"><Kicker text="3. The page" /></div>
<DocLayout
  title={tree.title}
  leftLabel="Files"
  rightLabel="On this page"
  {...kicker === undefined ? {} : { kicker }}
  {...tree.sections.length > 0 ? { right: toc } : {}}
>
  {#snippet left()}<div class="markdown-file-links">
      <Link href={storyOf('simple')} label="Notes of the week" current={file === 'simple'} /><Link
        href={storyOf('medium')}
        label="Runbook"
        current={file === 'medium'}
      /><Link href={storyOf('complex')} label="Design record" current={file === 'complex'} />
    </div>{/snippet}
  <Markdown {tree} {texts} part="1" omitTitle />
</DocLayout>
