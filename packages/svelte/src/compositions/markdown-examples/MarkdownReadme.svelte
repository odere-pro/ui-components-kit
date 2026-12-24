<script lang="ts">
  import '@odere-pro/css/theme.css';
  import './markdown-examples.css';
  import { markdown } from '@odere-pro/core';
  import Markdown from '../../components/Markdown/Markdown.svelte';
  import readme from './readme.md?raw';

  const { texts } = markdown.fixtures.default;
</script>

<main class="markdown-readme"><Markdown text={readme} {texts} /></main>
