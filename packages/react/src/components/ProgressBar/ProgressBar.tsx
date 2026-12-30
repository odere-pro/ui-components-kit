'use client';

import '@odere-pro/ui-components-kit-css/components/progress-bar.css';
import { Fragment, useId, useRef, type ComponentProps } from 'react';
import {
  givenProps,
  partId,
  progress,
  progressBar,
  progressBarProblems,
  rootAttributes,
  type ProgressBarProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';
import { bindPageScrollspy } from '../../page-scrollspy.ts';
import { useRoot, useShown } from '../../use-root.ts';

export type ProgressBarProps = ContractProps &
  Omit<ComponentProps<'div'>, keyof ContractProps | 'children'>;

const followScroll = (root: HTMLElement): (() => void) =>
  root.dataset.uiProgress === undefined ? () => undefined : progress.watchProgress(root, window);

export default function ProgressBar({ ref: page, ...props }: ProgressBarProps) {
  const barId = partId('progress-bar', 'bar', useId());
  const { root, ref } = useRoot(page);
  const {
    value,
    label,
    text,
    max = 100,
    template,
    detail,
    detailTemplate,
    detailStart,
    variant = 'plain',
    ...attributes
  } = givenProps(progressBar.props, checked('ProgressBar', props, progressBarProblems));
  useShown(root, followScroll, JSON.stringify([template, max]));
  const scroll = template !== undefined;
  const shown = scroll ? 0 : progress.clampValue(value, max);
  const words = scroll ? progress.fillTemplate(template, 0) : text;
  const own = {
    className: 'ui-progress-bar',
    'data-variant': variant,
    'data-ui-progress': scroll ? '' : undefined,
    'data-text': template,
  };
  return (
    <div {...rootAttributes(own, attributes)} ref={ref}>
      <label htmlFor={barId}>{label}</label>
      <Fragment key={template}>
        <progress id={barId} value={shown} max={max} aria-valuetext={words} />
        <span aria-hidden="true" data-ui-progress-text="">
          {words}
        </span>
      </Fragment>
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
