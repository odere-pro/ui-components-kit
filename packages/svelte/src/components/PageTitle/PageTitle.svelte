<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/page-title.css';
  import {
    pageTitle,
    pageTitleProblems,
    partId,
    type PageTitleProps,
  } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import type { HTMLAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import Lead from '../Lead/Lead.svelte';

  type Props = PageTitleProps & Omit<HTMLAttributes<HTMLElement>, keyof PageTitleProps>;

  const uid = $props.id();
  const props: Props = $props();
  const { title, lead, tallMesh, ...attributes } = $derived(
    givenProps(pageTitle.props, checked('PageTitle', props, pageTitleProblems)),
  );
  const root = $derived(
    rootAttributes(
      {
        class: 'ui-page-title',
        'data-part': 'root',
        'data-tall-mesh': tallMesh === true ? '' : undefined,
      },
      attributes,
    ),
  );
  const grain = partId('page-title', 'grain', uid);
</script>

<header {...root}>
  <div data-part="mesh" aria-hidden="true">
    <svg>
      <filter id={grain}>
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"
        ></feTurbulence>
        <feColorMatrix type="saturate" values="0"></feColorMatrix>
      </filter>
      <rect width="100%" height="100%" filter={`url(#${grain})`}></rect>
    </svg>
  </div>
  <h1 data-part="title">{title}</h1>
  {#if lead !== undefined}<Lead text={lead} onMesh />{/if}
</header>
