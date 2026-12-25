<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/link.css';
  import { link, linkProblems, type LinkProps } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import { open16 } from '@odere-pro/ui-components-kit-icons';
  import type { Snippet } from 'svelte';
  import type { HTMLAnchorAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import VisuallyHidden from '../VisuallyHidden/VisuallyHidden.svelte';

  type Own = LinkProps & { labelContent?: Snippet };
  type Props = Own & Omit<HTMLAnchorAttributes, keyof Own>;

  const { labelContent, ...props }: Props = $props();
  const { href, label, current, external, externalHint, ...attributes } = $derived(
    givenProps(link.props, checked('Link', props, linkProblems)),
  );
  const outside = $derived(external === true);
  const root = $derived(
    rootAttributes(
      {
        class: 'ui-link',
        href,
        'aria-current': current === true ? 'page' : undefined,
        target: outside ? '_blank' : undefined,
        rel: outside ? 'noopener' : undefined,
      },
      attributes,
    ),
  );
</script>

<a {...root}>
  {#if labelContent}{@render labelContent()}{:else}{label}{/if}{#if outside}{@html open16}{#if externalHint !== undefined}<VisuallyHidden
        text={` ${externalHint}`}
      />{/if}{/if}
</a>
