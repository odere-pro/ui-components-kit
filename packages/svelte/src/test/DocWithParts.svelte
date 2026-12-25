<script lang="ts">
  import { docLayout } from '@odere-pro/ui-components-kit-core';
  import DocLayout from '../components/DocLayout/DocLayout.svelte';
  import DocParts from './DocParts.svelte';
</script>

<DocLayout {...docLayout.fixtures.default}><DocParts paragraphs={['Text.']} /></DocLayout>
