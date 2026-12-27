'use client';

import '@odere-pro/ui-components-kit-css/components/review-panel.css';
import '@odere-pro/ui-components-kit-css/components/visually-hidden.css';
import {
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
  type Ref,
} from 'react';
import {
  givenProps,
  partId,
  reviewFlow,
  reviewPanel,
  reviewPanelEvents,
  reviewPanelProblems,
  rootAttributes,
  type ReviewPanelProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';
import { takeEvents, useEvents, type EventProps } from '../../events.ts';
import { hasFocus } from '../../focus.ts';
import { BeforeChange, useRound } from '../../new-change.tsx';
import { useRoot, useShown } from '../../use-root.ts';
import Button from '../Button/Button.tsx';

type Own = ContractProps & EventProps<'ReviewPanel'> & { changes?: ReactNode };
export type ReviewPanelProps = Own & Omit<ComponentProps<'section'>, keyof Own | 'children'>;

type PanelProps = {
  given: Omit<ReviewPanelProps, keyof EventProps<'ReviewPanel'> | 'ref' | 'changes'>;
  changes: ReactNode;
  heading: string;
  listeners: ReturnType<typeof takeEvents>['listeners'];
  ref: Ref<HTMLElement>;
};

type EntryProps = {
  entry: ContractProps['files'][number];
  addedText: string;
  removedText: string;
};

function EntryText({ entry, addedText, removedText }: EntryProps) {
  return (
    <>
      <code>{entry.file}</code>{' '}
      <span>
        <span aria-hidden="true">+</span>
        <span className="ui-visually-hidden">{`${addedText} `}</span>
        {entry.added}
      </span>{' '}
      <span>
        <span aria-hidden="true">-</span>
        <span className="ui-visually-hidden">{`${removedText} `}</span>
        {entry.removed}
      </span>
    </>
  );
}

function Panel({ given, changes, heading, listeners, ref: page }: PanelProps) {
  const {
    task,
    files,
    currentFile,
    closed,
    commitLabel,
    closedLabel,
    addedText,
    removedText,
    ...attributes
  } = given;
  const { root, ref } = useRoot(page);
  const listed = JSON.stringify(files);
  const asked = useRef(currentFile);
  useShown(root, reviewFlow.bindReviewPanel, JSON.stringify([listed, closed]));
  useEvents(root, listeners);
  const current = currentFile ?? files[0]?.file;
  const statusText = closed ? closedLabel : '';
  const [firstStatus] = useState(statusText);
  useLayoutEffect(() => {
    const status = root.current?.querySelector(':scope > [data-ui-status]');
    if (status && status.textContent !== statusText) status.textContent = statusText;
  }, [root, statusText]);
  useLayoutEffect(() => {
    const buttons = [
      ...(root.current?.querySelectorAll<HTMLElement>(':scope > ul > li > button') ?? []),
    ];
    const isNew = currentFile !== undefined && currentFile !== asked.current;
    asked.current = currentFile;
    const chosen = buttons.find(
      (button) => button.ariaCurrent === 'true' && button.dataset.value !== current,
    );
    const shown = isNew ? current : (chosen?.dataset.value ?? current);
    for (const button of buttons)
      if (button.dataset.value === shown) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
  }, [root, current, currentFile, listed]);
  const own = {
    className: 'ui-review-panel',
    'data-ui-review-panel': '',
    'aria-labelledby': heading,
    'data-ui-closed-label': closedLabel,
    'data-closed': closed ? '' : undefined,
  };
  return (
    <section {...rootAttributes(own, attributes)} ref={ref}>
      <h3 id={heading} tabIndex={-1}>
        {task}
      </h3>
      <ul role="list">
        {files.map((entry) => {
          const text = <EntryText entry={entry} addedText={addedText} removedText={removedText} />;
          return (
            <li key={entry.file}>
              {!closed && (
                <Button
                  label={`${entry.file} ${addedText} ${entry.added} ${removedText} ${entry.removed}`}
                  value={entry.file}
                  current={entry.file === current}
                  hidden
                  labelContent={text}
                />
              )}
              <span data-ui-file-text="">{text}</span>
            </li>
          );
        })}
      </ul>
      {!closed && <div data-ui-changes="">{changes}</div>}
      {!closed && (
        <div data-ui-actions="" hidden>
          <Button label={commitLabel} value="commit" />
        </div>
      )}
      <p role="status" data-ui-status="">
        {firstStatus}
      </p>
    </section>
  );
}

export default function ReviewPanel({ ref: page, changes, ...props }: ReviewPanelProps) {
  const uid = useId();
  const { root, ref } = useRoot(page);
  const { listeners, others } = takeEvents(reviewPanelEvents, props);
  const given = givenProps(reviewPanel.props, checked('ReviewPanel', others, reviewPanelProblems));
  const { task, files, closed } = given;
  const round = useRound(
    root,
    JSON.stringify([task, files]),
    ({ dataset }) => !closed && dataset.closed !== undefined,
  );
  return (
    <>
      <Panel
        key={round.count}
        ref={ref}
        given={given}
        changes={changes}
        heading={partId('review-panel', 'heading', uid)}
        listeners={listeners}
      />
      {round.watch}
      <BeforeChange
        now={closed}
        look={(_, now) => {
          const old = root.current;
          if (!now || old === null || old.dataset.closed !== undefined) return null;
          return hasFocus(old) || null;
        }}
        then={() => root.current?.querySelector<HTMLElement>(':scope > h3')?.focus()}
      />
      <BeforeChange
        now={files}
        look={(_, now) => {
          const held = root.current?.querySelector<HTMLElement>(':scope > ul > li > button:focus');
          return (held && !now.some(({ file }) => file === held.dataset.value)) || null;
        }}
        then={() => root.current?.querySelector<HTMLElement>(':scope > h3')?.focus()}
      />
    </>
  );
}
