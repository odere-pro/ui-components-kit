<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/part-nav.css';
  import { partNavProblems, type PartNavProps } from '@odere-pro/ui-components-kit-core';
  import type { HTMLAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import { bindPageScrollspy } from '../../page-scrollspy.ts';
  import { whileShown } from '../../while-shown.ts';
  import Link from '../Link/Link.svelte';

  type Props = PartNavProps & Omit<HTMLAttributes<HTMLElement>, keyof PartNavProps>;

  const props: Props = $props();
  const { label, parts, ...attributes } = $derived(checked('PartNav', props, partNavProblems));
  const root = $derived(rootAttributes({ class: 'ui-part-nav', 'aria-label': label }, attributes));
</script>

<nav {...root} {@attach whileShown(bindPageScrollspy, parts)}>
  <ol role="list">
    {#each parts as part, i (i)}<li data-part-link={part.number}>
        <span aria-hidden="true">{part.number}</span><span>
          <Link href={`#${part.id}`} label={part.label} title={part.label} />
        </span>
      </li>{/each}
  </ol>
</nav>
