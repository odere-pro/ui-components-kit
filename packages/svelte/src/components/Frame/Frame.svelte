<script lang="ts">
  import '@odere-pro/ui-components-kit-css/theme.css';
  import '@odere-pro/ui-components-kit-css/components/frame.css';
  import { frame, frameProblems, type FrameProps } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';

  type Own = FrameProps & { children?: Snippet; header?: Snippet; left?: Snippet; right?: Snippet };
  type Props = Own & Omit<HTMLAttributes<HTMLDivElement>, keyof Own>;

  const { children, header, left, right, ...props }: Props = $props();
  const { leftLabel, rightLabel, skipLabel, ...attributes } = $derived(
    givenProps(frame.props, checked('Frame', props, frameProblems)),
  );
  const root = $derived(rootAttributes({ class: 'ui-frame' }, attributes));
</script>

<div {...root}>
  {#if skipLabel !== undefined}<a href="#main">{skipLabel}</a>{/if}
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <aside aria-label={leftLabel} tabindex="0" data-slot="left">{@render left?.()}</aside>
  <main id="main" tabindex="-1">
    {#if header}{@render header()}
      <div data-slot="content">{@render children?.()}</div>{:else}{@render children?.()}{/if}
  </main>
  {#if right}<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
    <aside aria-label={rightLabel} tabindex="0" data-slot="right">
      {@render right()}
    </aside>{/if}
</div>
