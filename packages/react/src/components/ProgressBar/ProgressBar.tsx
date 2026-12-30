'use client';

import '@odere-pro/ui-components-kit-css/components/button.css';
import '@odere-pro/ui-components-kit-css/components/progress-bar.css';
import { Fragment, useId, useRef, type ComponentProps } from 'react';
import {
  givenProps,
  partId,
  progress,
  progressBar,
  progressBarEvents,
  progressBarProblems,
  rootAttributes,
  type ProgressBarProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';
import { takeEvents, useEvents, type EventProps } from '../../events.ts';
import { bindPageScrollspy } from '../../page-scrollspy.ts';
import { useRoot, useShown } from '../../use-root.ts';

type Own = ContractProps & EventProps<'ProgressBar'>;
export type ProgressBarProps = Own & Omit<ComponentProps<'div'>, keyof Own | 'children'>;

const followScroll = (root: HTMLElement): (() => void) =>
  root.dataset.uiProgress === undefined ? () => undefined : progress.watchProgress(root, window);

export default function ProgressBar({ ref: page, ...props }: ProgressBarProps) {
  const uid = useId();
  const barId = partId('progress-bar', 'bar', uid);
  const labelId = partId('progress-bar', 'label', uid);
  const { root, ref } = useRoot(page);
  const { listeners, others } = takeEvents(progressBarEvents, props);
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
  } = givenProps(progressBar.props, checked('ProgressBar', others, progressBarProblems));
  useEvents(root, listeners);
  useShown(root, progress.bindProgressStop, String(stopLabel === undefined));
  useShown(root, followScroll, JSON.stringify([template, max]));
  const scroll = template !== undefined;
  const isOpen = indeterminate === true;
  const shown = scroll ? 0 : progress.clampValue(value, max);
  const words = scroll ? progress.fillTemplate(template, 0) : text;
  const own = {
    className: 'ui-progress-bar',
    'data-variant': variant,
    'data-ui-progress': scroll ? '' : undefined,
    'data-ui-progress-stop': stopLabel === undefined ? undefined : '',
    'data-text': template,
  };
  return (
    <div {...rootAttributes(own, attributes)} ref={ref}>
      <label id={stopLabel === undefined ? undefined : labelId} htmlFor={barId}>
        {label}
      </label>
      <Fragment key={template}>
        <progress
          key={String(isOpen)}
          id={barId}
          value={isOpen ? undefined : shown}
          max={max}
          aria-valuetext={words}
        />
        <span aria-hidden="true" data-ui-progress-text="">
          {words}
        </span>
      </Fragment>
      {stopLabel !== undefined && (
        <button
          className="ui-button"
          type="button"
          data-value="stop"
          aria-describedby={labelId}
          hidden
        >
          {stopLabel}
        </button>
      )}
      {detailTemplate !== undefined ? (
        <Counter
          key={detailTemplate}
          template={detailTemplate}
          start={detailStart}
          detail={detail}
        />
      ) : (
        detail !== undefined && <p>{detail}</p>
      )}
    </div>
  );
}

type CounterProps = { template: string; start: string | undefined; detail: string | undefined };

function Counter({ template, start, detail }: CounterProps) {
  const line = useRef<HTMLParagraphElement>(null);
  useShown(line, bindPageScrollspy, detail);
  return (
    <p
      ref={line}
      data-ui-counter=""
      data-text={template}
      data-start={start}
      hidden={detail === undefined}
    >
      {detail}
    </p>
  );
}
