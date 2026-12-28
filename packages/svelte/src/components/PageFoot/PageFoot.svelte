<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/page-foot.css';
  import {
    pageFoot,
    pageFootProblems,
    versionPieces,
    type PageFootProps,
  } from '@odere-pro/ui-components-kit-core';
  import type { HTMLAttributes } from 'svelte/elements';
  import { checked } from '../../checked.ts';
  import { givenProps } from '../../given-props.ts';
  import { rootAttributes } from '../../root-attributes.ts';
  import Link from '../Link/Link.svelte';

  type Props = PageFootProps & Omit<HTMLAttributes<HTMLElement>, keyof PageFootProps>;

  const props: Props = $props();
  const { name, version, topLabel, topHref, ...attributes } = $derived(
    givenProps(pageFoot.props, checked('PageFoot', props, pageFootProblems)),
  );
  const root = $derived(rootAttributes({ class: 'ui-page-foot', 'data-part': 'root' }, attributes));
</script>

<footer {...root}>
  <span data-part="name">{name}</span>{#if version}<span data-part="version">
      {#each versionPieces(version.text) as piece, at (at)}{#if piece === '{date}'}<time
            datetime={version.date}
          >
            {version.date}
          </time>{:else if piece !== '{version}'}{piece}{:else if version.href === undefined}{version.label}{:else}<Link
            href={version.href}
            label={version.label}
          />{/if}{/each}
    </span>{/if}{#if topLabel !== undefined && topHref !== undefined}<Link
      href={topHref}
      label={topLabel}
      data-part="top"
    />{/if}
</footer>
