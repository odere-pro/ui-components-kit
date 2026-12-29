<script lang="ts">
  import '../shared/content.css';
  import './questions.css';
  import FilterBar from '../../components/FilterBar/FilterBar.svelte';
  import Link from '../../components/Link/Link.svelte';
  import Section from '../../components/Section/Section.svelte';
  import type { Place } from '../shared/sections.ts';
  import { filterBar, numberOfQuestion, questions } from './data.ts';

  type Props = Pick<Place, 'level'>;

  const { level = 2 }: Props = $props();
</script>

<div class="example-content">
  <FilterBar {...filterBar} />
  <ul id={filterBar.list} class="questions" role="list" aria-label="Questions">
    {#each questions as { id, title, readers, answer, source }, index (id)}
      <li data-values={readers.join(' ')}>
        <Section
          {id}
          {title}
          {level}
          number={numberOfQuestion(index)}
          linkLabel={`Link to question ${numberOfQuestion(index)}`}
        >
          <p>{answer}</p>
          <p class="questions-source">
            Source:{' '}<Link {...source} external externalHint="(opens in a new tab)" />
          </p>
        </Section>
      </li>
    {/each}
  </ul>
</div>
