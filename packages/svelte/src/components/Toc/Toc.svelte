<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/toc.css';
  import { toc, tocProblems, tocText, type TocProps } from '@odere-pro/ui-components-kit-core';
  import type { HTMLAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { givenProps } from '../../given-props.ts';
  import { checked } from '../../checked.ts';
  import { bindPageScrollspy } from '../../page-scrollspy.ts';
  import { whileShown } from '../../while-shown.ts';
  import Link from '../Link/Link.svelte';

  type Props = TocProps & Omit<HTMLAttributes<HTMLElement>, keyof TocProps>;

  const props: Props = $props();
  const { part, label, items, ...attributes } = $derived(
    givenProps(toc.props, checked('Toc', props, tocProblems)),
  );
  const root = $derived(
    rootAttributes({ class: 'ui-toc', 'aria-label': label, 'data-toc': part }, attributes),
  );
</script>

<nav {...root} {@attach whileShown(bindPageScrollspy, [part, items])}>
  <ul role="list">
    {#each items as item, i (i)}<li>
        <Link href={`#${item.id}`} label={tocText(item)} title={tocText(item)} />
      </li>{/each}
  </ul>
</nav>
