<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/error-summary.css';
  import {
    errorHref,
    errorLinks,
    errorSummary,
    errorSummaryProblems,
    partId,
    type ErrorSummaryProps,
  } from '@odere-pro/ui-components-kit-core';
  import { errorCircle16 } from '@odere-pro/ui-components-kit-icons';
  import type { HTMLAttributes } from 'svelte/elements';
  import { checked } from '../../checked.ts';
  import { givenProps } from '../../given-props.ts';
  import { rootAttributes } from '../../root-attributes.ts';
  import { whileShown } from '../../while-shown.ts';
  import Link from '../Link/Link.svelte';

  type Props = ErrorSummaryProps & Omit<HTMLAttributes<HTMLDivElement>, keyof ErrorSummaryProps>;

  const uid = $props.id();
  const props: Props = $props();
  const { label, errors, ...attributes } = $derived(
    givenProps(errorSummary.props, checked('ErrorSummary', props, errorSummaryProblems)),
  );
  const titleId = partId('error-summary', 'title', uid);
  const root = $derived(
    rootAttributes(
      {
        class: 'ui-error-summary',
        'data-part': 'root',
        'data-ui-error-summary': '',
        role: 'group',
        tabindex: '-1',
        'aria-labelledby': titleId,
        hidden: errors.length === 0,
      },
      attributes,
    ),
  );
</script>

<div {...root} {@attach whileShown(errorLinks.bindErrorSummary)}>
  <p data-part="title">{@html errorCircle16}<span id={titleId}>{label}</span></p>
  <ul data-part="list" role="list">
    {#each errors as { name, text }, index (index)}
      <li><Link href={errorHref(name)} label={text} /></li>
    {/each}
  </ul>
</div>
