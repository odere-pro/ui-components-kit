<script lang="ts">
  import '@odere-pro/ui-components-kit-css/theme.css';
  import './markdown-examples.css';
  import { markdown } from '@odere-pro/ui-components-kit-core';
  import Markdown from '../../components/Markdown/Markdown.svelte';
  import readme from './readme.md?raw';

  const { texts } = markdown.fixtures.default;
</script>

<main class="markdown-readme"><Markdown text={readme} {texts} /></main>
