<script lang="ts">
  import './principles.css';
  import Link from '../../../components/Link/Link.svelte';
  import { pages } from './questions.ts';
</script>

<ul class="principles-questions" role="list">
  {#each pages as { title, href, questions } (href)}<li>
      <Link {href} label={title} data-page-link target="_top" />
      <ul role="list">
        {#each questions as question (question)}<li>{question}</li>{/each}
      </ul>
    </li>{/each}
</ul>
