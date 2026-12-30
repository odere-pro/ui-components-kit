<script lang="ts">
  import '@odere-pro/ui-components-kit-css/theme.css';
  import '@odere-pro/ui-components-kit-css/components/frame.css';
  import {
    frame,
    frameProblems,
    partId,
    sideColumns,
    type FrameProps,
  } from '@odere-pro/ui-components-kit-core';
  import { panelLeft16, panelRight16 } from '@odere-pro/ui-components-kit-icons';
  import type { EventProps } from '../../events.ts';
  import { givenProps } from '../../given-props.ts';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import { whileShown } from '../../while-shown.ts';
  import Button from '../Button/Button.svelte';

  type Own = FrameProps &
    EventProps<'Frame'> & {
      children?: Snippet;
      top?: Snippet;
      header?: Snippet;
      left?: Snippet;
      right?: Snippet;
      bottom?: Snippet;
      status?: Snippet;
      phoneNav?: Snippet;
    };
  type Props = Own & Omit<HTMLAttributes<HTMLDivElement>, keyof Own>;

  const uid = $props.id();
  const { children, top, header, left, right, bottom, status, phoneNav, ...props }: Props =
    $props();
  const {
    leftLabel,
    rightLabel,
    skipLabel,
    sideControls,
    rightWideOnly,
    leftRail,
    rightOverlay,
    bottomLabel,
    bottomClosed,
    ...attributes
  } = $derived(
    givenProps(
      frame.props,
      checked('Frame', props, (given) =>
        frameProblems(given, { right: right !== undefined, bottom: bottom !== undefined }),
      ),
    ),
  );
  const controls = $derived(sideControls === true);
  const hasLeft = $derived(!top || left !== undefined);
  const ids = $derived(
    controls
      ? { left: partId('frame', 'left', uid), right: partId('frame', 'right', uid) }
      : { left: undefined, right: undefined },
  );
  const root = $derived(
    rootAttributes(
      {
        class: 'ui-frame',
        'data-ui-side-controls': controls ? '' : undefined,
        'data-ui-right-wide-only': rightWideOnly === true ? '' : undefined,
        'data-ui-left-rail': leftRail === true ? '' : undefined,
        'data-ui-right-overlay': rightOverlay === true ? '' : undefined,
      },
      attributes,
    ),
  );
  const bindControls = (element: HTMLElement) =>
    sideColumns.bindFrame(element, sideColumns.browserEnv(window));

  $effect.pre(() => {
    if (controls) sideColumns.restoreSides(sideColumns.browserEnv(window));
  });
</script>

<div {...root} {@attach whileShown(bindControls, [controls, hasLeft, right, rightOverlay])}>
  {#if skipLabel !== undefined}<a href="#main">{skipLabel}</a>{/if}
  {#if top}<header data-slot="top">{@render top()}</header>{/if}
  {#if controls && hasLeft}<div data-part="left-toggle" hidden>
      <Button label={leftLabel} iconAlone aria-expanded="true" aria-controls={ids.left}>
        {@html panelLeft16}
      </Button>
    </div>{/if}
  {#if hasLeft}<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
    <aside id={ids.left} aria-label={leftLabel} tabindex="0" data-slot="left">
      {@render left?.()}
    </aside>{/if}
  {#if controls && hasLeft}<div
      {...sideColumns.handleAttributes('left', leftLabel, ids.left)}
    ></div>{/if}
  <main id="main" tabindex="-1">
    {#if header}{@render header()}
      <div data-slot="content">{@render children?.()}</div>{:else}{@render children?.()}{/if}
  </main>
  {#if controls && right && rightLabel !== undefined}<div
      {...sideColumns.handleAttributes('right', rightLabel, ids.right)}
    ></div>{/if}
  {#if bottom}<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
    <section
      aria-label={bottomLabel}
      tabindex="0"
      data-slot="bottom"
      hidden={bottomClosed === true}
    >
      {@render bottom()}
    </section>{/if}
  {#if controls && right && rightLabel !== undefined}<div data-part="right-toggle" hidden>
      <Button label={rightLabel} iconAlone aria-expanded="true" aria-controls={ids.right}>
        {@html panelRight16}
      </Button>
    </div>{/if}
  {#if right}<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
    <aside id={ids.right} aria-label={rightLabel} tabindex="0" data-slot="right">
      {@render right()}
    </aside>{/if}
  {#if status}<div data-slot="status">{@render status()}</div>{/if}
  {#if phoneNav}<div data-slot="phone-nav">{@render phoneNav()}</div>{/if}
</div>
