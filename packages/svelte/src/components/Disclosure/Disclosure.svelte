<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/disclosure.css';
  import {
    disclosure,
    disclosureProblems,
    type DisclosureProps,
  } from '@odere-pro/ui-components-kit-core';
  import { chevronRight16 } from '@odere-pro/ui-components-kit-icons';
  import type { Snippet } from 'svelte';
  import type { HTMLDetailsAttributes } from 'svelte/elements';
  import { checked } from '../../checked.ts';
  import { givenProps } from '../../given-props.ts';
  import { rootAttributes } from '../../root-attributes.ts';

  type Own = DisclosureProps & { children?: Snippet };
  type Props = Own & Omit<HTMLDetailsAttributes, keyof Own>;

  let { children, open: held = $bindable(), ...rest }: Props = $props();
  const { label, open, ...attributes } = $derived(
    givenProps(
      disclosure.props,
      checked('Disclosure', { ...rest, open: held } as Props, disclosureProblems),
    ),
  );
  const root = $derived(
    rootAttributes({ class: 'ui-disclosure', 'data-part': 'root' }, attributes),
  );
</script>

<details {...root} bind:open={() => open === true, (next) => (held = next)}>
  <summary data-part="trigger">
    <span data-part="chevron" aria-hidden="true">{@html chevronRight16}</span><span>{label}</span>
  </summary>
  <div data-part="content">{@render children?.()}</div>
</details>
