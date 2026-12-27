'use client';

import '@odere-pro/ui-components-kit-css/components/inline-diff.css';
import '@odere-pro/ui-components-kit-css/components/visually-hidden.css';
import { useId, useState, type ComponentProps } from 'react';
import {
  diffDecisions,
  givenProps,
  inlineDiff,
  inlineDiffEvents,
  inlineDiffProblems,
  partId,
  rootAttributes,
  type InlineDiffProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { checkmark16, dismiss16 } from '@odere-pro/ui-components-kit-icons';
import { checked } from '../../checked.ts';
import DiffCode from '../../diff/DiffCode.tsx';
import { takeEvents, useEvents, type EventProps } from '../../events.ts';
import { hasFocus, tell } from '../../focus.ts';
import Icon from '../../Icon.tsx';
import { BeforeChange } from '../../new-change.tsx';
import { useRoot, useShown } from '../../use-root.ts';
import Button from '../Button/Button.tsx';

type Own = ContractProps & EventProps<'InlineDiff'>;
export type InlineDiffProps = Own & Omit<ComponentProps<'div'>, keyof Own | 'children'>;

type Hunks = ContractProps['hunks'];

const signs = { same: '', added: '+ ', removed: '- ' } as const;

const partsOf = (root: HTMLElement): HTMLElement[] => [
  ...root.querySelectorAll<HTMLElement>(':scope > [data-ui-hunk]'),
];

const partOf = (parts: HTMLElement[], id: string): HTMLElement | undefined =>
  parts.find(({ dataset }) => dataset.id === id);

const focusOn = (root: HTMLElement | null, id: string): void => {
  if (root === null) return;
  const part = partOf(partsOf(root), id);
  const button = [...(part?.querySelectorAll('button') ?? [])].find((own) => own.checkVisibility());
  (button ?? part)?.focus();
};

const linesOf = (file: string, hunks: Hunks) =>
  new Map(hunks.map(({ id, lines }) => [id, JSON.stringify([file, lines])]));

const decisionsOf = (hunks: Hunks) => new Map(hunks.map(({ id, decision }) => [id, decision]));

export default function InlineDiff({ ref: page, ...props }: InlineDiffProps) {
  const uid = useId();
  const { root, ref } = useRoot(page);
  const { listeners, others } = takeEvents(inlineDiffEvents, props);
  const {
    file,
    hunks,
    reviewedBefore = 0,
    texts,
    ...attributes
  } = givenProps(inlineDiff.props, checked('InlineDiff', others, inlineDiffProblems));
  useEvents(root, listeners);
  useShown(root, diffDecisions.bindInlineDiff);
  const [rounds, setRounds] = useState<ReadonlyMap<string, number>>(new Map());
  const base = partId('inline-diff', 'hunk', uid);
  const reviewed = hunks.filter((hunk) => hunk.decision !== undefined).length;
  const countOf = (decided: number) =>
    texts.count === undefined
      ? undefined
      : diffDecisions.countText(
          texts.count,
          reviewedBefore + decided,
          reviewedBefore + hunks.length,
        );
  const count = countOf(reviewed);
  const counted = count !== undefined;
  const wordOf = { accepted: texts.accepted, rejected: texts.rejected };
  const spoken = { same: '', added: texts.added, removed: texts.removed };
  const own = {
    className: 'ui-inline-diff',
    'data-ui-inline-diff': '',
    'data-accepted': texts.accepted,
    'data-rejected': texts.rejected,
    'data-all-accepted': texts.allAccepted,
    'data-undone': texts.undone,
    'data-count': texts.count,
    'data-reviewed-before': counted ? reviewedBefore || undefined : undefined,
  };
  return (
    <>
      <div {...rootAttributes(own, attributes)} ref={ref}>
        {hunks.map((hunk, index) => {
          const list = `${base}-${index}`;
          const word = `${list}-word`;
          const decided = hunk.decision !== undefined;
          return (
            <div
              key={`${rounds.get(hunk.id) ?? 0} ${hunk.id}`}
              data-ui-hunk=""
              data-id={hunk.id}
              data-decision={hunk.decision}
              tabIndex={-1}
            >
              <div>
                {index === 0 && (
                  <p>
                    <code>{file}</code>
                  </p>
                )}
                <span key={hunk.decision ?? 'waiting'} data-ui-word="" id={word} hidden={!decided}>
                  {hunk.decision === undefined ? '' : wordOf[hunk.decision]}
                </span>
                <div data-ui-actions="" hidden>
                  <div data-ui-pending="" hidden={decided}>
                    <Button label={texts.accept} value="accept" describedBy={list}>
                      <Icon svg={checkmark16} />
                    </Button>
                    <Button label={texts.reject} value="reject" describedBy={list}>
                      <Icon svg={dismiss16} />
                    </Button>
                  </div>
                  <div data-ui-decided="" hidden={!decided}>
                    <Button label={texts.undo} value="undo" describedBy={`${word} ${list}`} />
                  </div>
                </div>
              </div>
              <ol id={list} role="list">
                {hunk.lines.map((line, i) => (
                  <li key={i} data-change={line.change}>
                    <span aria-hidden="true">{signs[line.change]}</span>
                    {line.change !== 'same' && (
                      <span className="ui-visually-hidden">{spoken[line.change]}</span>
                    )}
                    <DiffCode text={line.text} />
                  </li>
                ))}
              </ol>
            </div>
          );
        })}
        <div
          data-ui-foot={counted ? '' : undefined}
          data-ui-actions={counted ? undefined : ''}
          hidden={!counted}
        >
          {counted && (
            <span key={count} data-ui-count="">
              {count}
            </span>
          )}
          <div data-ui-actions="" hidden>
            <Button
              label={texts.acceptAll}
              value="acceptAll"
              seal
              disabled={reviewed === hunks.length}
            >
              <Icon svg={checkmark16} />
            </Button>
          </div>
        </div>
        <p className="ui-visually-hidden" role="status" data-ui-status="" />
      </div>
      <BeforeChange
        now={{ file, hunks }}
        look={(before, now) => {
          const node = root.current;
          if (node === null) return null;
          const parts = partsOf(node);
          const lines = linesOf(before.file, before.hunks);
          const next = linesOf(now.file, now.hunks);
          const last = decisionsOf(before.hunks);
          const old = now.hunks.flatMap(({ id, decision }) => {
            const part = partOf(parts, id);
            const isNew = lines.has(id) && lines.get(id) !== next.get(id);
            const isDecidedByUser =
              decision === last.get(id) && part?.dataset.decision !== decision;
            return part && isNew && isDecidedByUser ? [id] : [];
          });
          return old.length === 0 ? null : old;
        }}
        then={(old) => {
          setRounds((last) => {
            const next = new Map(last);
            for (const id of old) next.set(id, (next.get(id) ?? 0) + 1);
            return next;
          });
          if (root.current !== null) tell(root.current, '');
        }}
      />
      <BeforeChange
        now={hunks}
        look={(before, now) => {
          const node = root.current;
          if (node === null) return null;
          const parts = partsOf(node);
          const last = decisionsOf(before);
          const changed = now.flatMap(({ id, decision }) => {
            const part = partOf(parts, id);
            const isNew = last.has(id) && last.get(id) !== decision;
            return part && isNew && part.dataset.decision !== decision
              ? [{ part, id, decision }]
              : [];
          });
          const [first] = changed;
          if (first === undefined) return null;
          const foot = node.querySelector(':scope > div:not([data-ui-hunk])');
          const target =
            changed.find(({ part }) => hasFocus(part)) ?? (hasFocus(foot) ? first : undefined);
          const textOf = () => {
            if (first.decision === undefined) return texts.undone;
            if (changed.length === 1) return wordOf[first.decision];
            return changed.every(({ decision }) => decision === 'accepted')
              ? texts.allAccepted
              : undefined;
          };
          return { target, text: textOf() };
        }}
        then={({ target, text }) => {
          const node = root.current;
          if (node === null) return;
          if (target !== undefined) {
            const value = target.decision === undefined ? 'accept' : 'undo';
            partOf(partsOf(node), target.id)
              ?.querySelector<HTMLElement>(`button[data-value="${value}"]`)
              ?.focus();
          }
          const decided = partsOf(node).filter(({ dataset }) => dataset.decision !== undefined);
          tell(node, [text, countOf(decided.length)].filter(Boolean).join('. '));
        }}
      />
      <BeforeChange
        now={rounds}
        look={(before, now) => {
          const node = root.current;
          if (before === now || node === null) return null;
          const parts = partsOf(node);
          const held = [...now].find(
            ([id, round]) => before.get(id) !== round && hasFocus(partOf(parts, id) ?? null),
          );
          return held?.[0] ?? null;
        }}
        then={(id) => queueMicrotask(() => focusOn(root.current, id))}
      />
      <BeforeChange
        now={hunks}
        look={(before, now) => {
          const parts = root.current === null ? [] : partsOf(root.current);
          const place = before.findIndex(({ id }) => hasFocus(partOf(parts, id)));
          const isGone = place !== -1 && !now.some(({ id }) => id === before[place]?.id);
          return isGone ? (now[Math.min(place, now.length - 1)]?.id ?? null) : null;
        }}
        then={(id) => queueMicrotask(() => focusOn(root.current, id))}
      />
    </>
  );
}
