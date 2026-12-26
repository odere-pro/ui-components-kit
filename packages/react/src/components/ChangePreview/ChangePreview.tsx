'use client';

import '@odere-pro/ui-components-kit-css/components/visually-hidden.css';
import '@odere-pro/ui-components-kit-css/components/agent-line.css';
import '@odere-pro/ui-components-kit-css/components/change-preview.css';
import { useId, useState, type ComponentProps, type Ref } from 'react';
import {
  changePreview,
  changePreviewEvents,
  changePreviewProblems,
  changePreviewState,
  givenProps,
  partId,
  previewDecisions,
  rootAttributes,
  type ChangePreviewProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { checkmark16 } from '@odere-pro/ui-components-kit-icons';
import { checked } from '../../checked.ts';
import DiffCode from '../../diff/DiffCode.tsx';
import { takeEvents, useEvents, type EventProps } from '../../events.ts';
import { hasFocus, tell } from '../../focus.ts';
import Icon from '../../Icon.tsx';
import { BeforeChange, useRound } from '../../new-change.tsx';
import { useRoot, useShown } from '../../use-root.ts';
import AgentLine from '../AgentLine/AgentLine.tsx';
import Button from '../Button/Button.tsx';

type Own = ContractProps & EventProps<'ChangePreview'>;
export type ChangePreviewProps = Own & Omit<ComponentProps<'section'>, keyof Own | 'children'>;

type PreviewProps = {
  given: Omit<ChangePreviewProps, keyof EventProps<'ChangePreview'> | 'ref'>;
  heading: string;
  listeners: ReturnType<typeof takeEvents>['listeners'];
  ref: Ref<HTMLElement>;
};

const signs = { same: '', added: '+ ', removed: '- ' } as const;

function Preview({ given, heading, listeners, ref: page }: PreviewProps) {
  const {
    agentLine,
    title,
    file,
    lines,
    applyLabel,
    discardLabel,
    decision,
    acceptedText,
    rejectedText,
    removedText,
    addedText,
    ...attributes
  } = given;
  const { root, ref } = useRoot(page);
  useEvents(root, listeners);
  const [bound, setBound] = useState({ decision, opened: 0 });
  if (bound.decision !== decision)
    setBound({ decision, opened: bound.opened + (decision === undefined ? 1 : 0) });
  useShown(root, previewDecisions.bindChangePreview, String(bound.opened));
  const agentState = changePreviewState(decision);
  const spoken = { same: '', added: addedText, removed: removedText };
  const word = { accepted: acceptedText, rejected: rejectedText };
  const own = {
    className: 'ui-change-preview',
    'data-ui-change-preview': '',
    'aria-labelledby': heading,
    'data-ui-accepted': acceptedText,
    'data-ui-rejected': rejectedText,
    'data-ui-done': agentLine?.stateLabels.done,
    'data-decision': decision,
  };
  return (
    <section {...rootAttributes(own, attributes)} ref={ref}>
      {agentLine && (
        <AgentLine
          key={`agent ${decision}`}
          label={agentLine.label}
          state={agentState}
          stateLabel={agentLine.stateLabels[agentState]}
          {...(agentLine.time === undefined ? {} : { time: agentLine.time })}
        />
      )}
      <header>
        <h3 id={heading} tabIndex={-1}>
          {title}
        </h3>
        {file !== undefined && (
          <p>
            <code>{file}</code>
          </p>
        )}
      </header>
      <ol role="list">
        {lines.map((line, i) => (
          <li key={i} data-change={line.change}>
            <span aria-hidden="true">{signs[line.change]}</span>
            {line.change !== 'same' && (
              <span className="ui-visually-hidden">{spoken[line.change]}</span>
            )}
            <DiffCode text={line.text} />
          </li>
        ))}
      </ol>
      {decision === undefined && (
        <div data-ui-actions="" hidden>
          <Button label={applyLabel} value="apply" seal describedBy={heading}>
            <Icon svg={checkmark16} />
          </Button>
          <Button label={discardLabel} value="discard" describedBy={heading} />
        </div>
      )}
      <p key={`word ${decision}`} data-ui-word="" hidden={decision === undefined}>
        {decision && word[decision]}
      </p>
      <p className="ui-visually-hidden" role="status" data-ui-status="" />
    </section>
  );
}

export default function ChangePreview({ ref: page, ...props }: ChangePreviewProps) {
  const uid = useId();
  const { root, ref } = useRoot(page);
  const { listeners, others } = takeEvents(changePreviewEvents, props);
  const given = givenProps(
    changePreview.props,
    checked('ChangePreview', others, changePreviewProblems),
  );
  const { title, file, lines, decision, acceptedText, rejectedText } = given;
  const round = useRound(
    root,
    JSON.stringify([title, file, lines]),
    ({ dataset }) => decision === undefined && dataset.decision !== undefined,
  );
  const word = { accepted: acceptedText, rejected: rejectedText };
  return (
    <>
      <Preview
        key={round.count}
        ref={ref}
        given={given}
        heading={partId('change-preview', 'heading', uid)}
        listeners={listeners}
      />
      {round.watch}
      <BeforeChange
        now={decision}
        look={(before, now) => {
          const old = root.current;
          if (before === now || old === null || now === undefined) return null;
          if (old.dataset.decision === now) return null;
          const held = hasFocus(old.querySelector(':scope > [data-ui-actions]'));
          return { held, text: word[now] };
        }}
        then={({ held, text }) => {
          const node = root.current;
          if (node === null) return;
          if (held) node.querySelector<HTMLElement>(':scope > header > h3')?.focus();
          tell(node, text);
        }}
      />
    </>
  );
}
