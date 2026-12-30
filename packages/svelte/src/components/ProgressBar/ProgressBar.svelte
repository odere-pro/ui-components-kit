<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/button.css';
  import '@odere-pro/ui-components-kit-css/components/progress-bar.css';
  import {
    partId,
    progress,
    progressBar,
    progressBarProblems,
    type ProgressBarProps,
  } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import type { HTMLAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import type { EventProps } from '../../events.ts';
  import { bindPageScrollspy } from '../../page-scrollspy.ts';
  import { whileShown } from '../../while-shown.ts';

  type Own = ProgressBarProps & EventProps<'ProgressBar'>;
  type Props = Own & Omit<HTMLAttributes<HTMLDivElement>, keyof Own>;

  const uid = $props.id();
  const props: Props = $props();
  const {
    value = 0,
    label,
    text,
    max = 100,
    indeterminate,
    stopLabel,
    template,
    detail,
    detailTemplate,
    detailStart,
    variant = 'plain',
    ...attributes
  } = $derived(givenProps(progressBar.props, checked('ProgressBar', props, progressBarProblems)));
  const scroll = $derived(template !== undefined);
  const shown = $derived(scroll ? 0 : progress.clampValue(value, max));
  const words = $derived(template === undefined ? text : progress.fillTemplate(template, 0));
  const barId = partId('progress-bar', 'bar', uid);
  const labelId = partId('progress-bar', 'label', uid);
  const root = $derived(
    rootAttributes(
      {
        class: 'ui-progress-bar',
        'data-variant': variant,
        'data-ui-progress': scroll ? '' : undefined,
        'data-ui-progress-stop': stopLabel === undefined ? undefined : '',
        'data-text': template,
      },
      attributes,
    ),
  );
  const followScroll = (bar: HTMLElement) => progress.watchProgress(bar, window);
</script>

<div
  {...root}
  {@attach stopLabel !== undefined && whileShown(progress.bindProgressStop)}
  {@attach scroll && whileShown(followScroll, [template, max])}
>
  <label id={stopLabel === undefined ? undefined : labelId} for={barId}>
    {label}
  </label>{#key template}{#if indeterminate === true}<progress
        id={barId}
        {max}
        aria-valuetext={words}
      ></progress>{:else}<progress id={barId} value={shown} {max} aria-valuetext={words}
      ></progress>{/if}<span aria-hidden="true" data-ui-progress-text>
      {words}
    </span>{/key}{#if stopLabel !== undefined}<button
      class="ui-button"
      type="button"
      data-value="stop"
      aria-describedby={labelId}
      hidden
    >
      {stopLabel}
    </button>{/if}
  {#key detailTemplate}{#if detail !== undefined || detailTemplate !== undefined}<p
        data-ui-counter={detailTemplate === undefined ? undefined : ''}
        data-text={detailTemplate}
        data-start={detailStart}
        hidden={detail === undefined}
        {@attach detailTemplate !== undefined && whileShown(bindPageScrollspy)}
      >
        {detail}
      </p>{/if}{/key}
</div>
