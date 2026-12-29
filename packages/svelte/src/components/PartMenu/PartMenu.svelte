<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/part-menu.css';
  import {
    partMenu,
    partMenuProblems,
    tocText,
    type PartMenuProps,
  } from '@odere-pro/ui-components-kit-core';
  import type { HTMLDetailsAttributes } from 'svelte/elements';
  import { checked } from '../../checked.ts';
  import { givenProps } from '../../given-props.ts';
  import { rootAttributes } from '../../root-attributes.ts';
  import Disclosure from '../Disclosure/Disclosure.svelte';
  import Link from '../Link/Link.svelte';

  type Props = PartMenuProps & Omit<HTMLDetailsAttributes, keyof PartMenuProps | 'children'>;

  const props: Props = $props();
  const { label, navLabel, items, ...attributes } = $derived(
    givenProps(partMenu.props, checked('PartMenu', props, partMenuProblems)),
  );
  const root = $derived(rootAttributes({ class: 'ui-part-menu' }, attributes));
</script>

<Disclosure {...root} {label}>
  <nav data-part="nav" aria-label={navLabel}>
    <ul role="list" data-part="list">
      {#each items as item, i (i)}<li>
          <Link href={`#${item.id}`} label={tocText(item)} />
          {#if item.items !== undefined}<ul role="list" data-part="list">
              {#each item.items as heading, j (j)}<li>
                  <Link href={`#${heading.id}`} label={tocText(heading)} />
                </li>{/each}
            </ul>{/if}
        </li>{/each}
    </ul>
  </nav>
</Disclosure>
