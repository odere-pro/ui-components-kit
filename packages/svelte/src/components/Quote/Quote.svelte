<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/quote.css';
  import { quote, quoteProblems, type QuoteProps } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import type { Snippet } from 'svelte';
  import type { HTMLBlockquoteAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';

  type Own = QuoteProps & { children?: Snippet };
  type Props = Own & Omit<HTMLBlockquoteAttributes, keyof Own>;

  const { children, ...props }: Props = $props();
  const { text, ...attributes } = $derived(
    givenProps(quote.props, checked('Quote', props, quoteProblems)),
  );
  const root = $derived(rootAttributes({ class: 'ui-quote' }, attributes));
</script>

<blockquote {...root}>
  {#if text !== undefined}<p>{text}</p>{/if}{@render children?.()}
</blockquote>
