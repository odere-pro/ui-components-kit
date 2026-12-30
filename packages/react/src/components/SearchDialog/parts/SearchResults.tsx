import { memo } from 'react';
import { keySetsOf, resultShortcuts, type GivenGroup } from '@odere-pro/ui-components-kit-core';
import { moreHorizontal16 } from '@odere-pro/ui-components-kit-icons';
import Icon from '../../../Icon.tsx';
import { iconNamed } from '../../../icon-named.ts';
import VisuallyHidden from '../../VisuallyHidden/VisuallyHidden.tsx';

export type FirstResults = {
  groups: readonly GivenGroup[];
  isEmpty: boolean;
  text: string | undefined;
  noMessage: boolean;
  hasMenu: boolean;
  hasEnter: boolean;
  cut: string;
};

type Props = { listId: string; label: string; first: FirstResults };

function ResultIcon({ name }: { name: string | undefined }) {
  const svg = name === undefined ? undefined : iconNamed(name, 16);
  return svg === undefined ? null : <Icon svg={svg} />;
}

type ResultProps = { item: GivenGroup['items'][number]; hasMenu: boolean; hasEnter: boolean };

function Result({ item, hasMenu, hasEnter }: ResultProps) {
  const { actions, mark, markLabel } = item;
  const Element = item.href === undefined ? 'button' : 'a';
  const target =
    item.href === undefined
      ? { type: 'button' as const, 'data-value': item.value ?? item.label }
      : { href: item.href };
  const menu =
    hasMenu && actions !== undefined ? { 'data-actions': JSON.stringify(actions) } : undefined;
  const row = (
    <Element
      {...target}
      {...menu}
      aria-keyshortcuts={resultShortcuts(item, hasMenu)}
      data-part="result"
      data-filter={item.filter}
      role="option"
      aria-selected="false"
      tabIndex={-1}
    >
      <ResultIcon name={item.icon} />
      {mark !== undefined && <span data-part="mark" data-tone={mark} aria-hidden="true" />}
      <span data-part="words">
        <span data-part="name">{item.label}</span>
        {mark !== undefined && markLabel !== undefined && (
          <>
            {' '}
            <VisuallyHidden text={markLabel} />
          </>
        )}
        {item.context !== undefined && (
          <>
            {' '}
            <span data-part="divider" aria-hidden="true">
              ·
            </span>{' '}
            <span data-part="context">{item.context}</span>
          </>
        )}
      </span>
      {item.endText !== undefined && (
        <>
          {' '}
          <span data-part="end">{item.endText}</span>
        </>
      )}
      {keySetsOf(item).map(({ signs, mac }, set) => (
        <span
          key={set}
          data-part="keys"
          data-ui-mac={mac}
          hidden={mac === 'true'}
          aria-hidden="true"
        >
          {signs.map((sign, at) => (
            <kbd key={at}>{sign}</kbd>
          ))}
        </span>
      ))}
      {hasEnter && (
        <kbd data-part="enter" aria-hidden="true">
          ↵
        </kbd>
      )}
    </Element>
  );
  if (menu === undefined) return row;
  return (
    <div>
      {row}
      <button type="button" data-part="more" aria-hidden="true" tabIndex={-1}>
        <Icon svg={moreHorizontal16} />
      </button>
    </div>
  );
}

function SearchResults({ listId, label, first }: Props) {
  return (
    <>
      <p data-part="message" aria-hidden="true" hidden={first.noMessage}>
        {first.text}
      </p>
      <div
        id={listId}
        data-part="results"
        role="listbox"
        aria-label={label}
        tabIndex={-1}
        hidden={first.isEmpty}
      >
        {first.groups.map((group, i) => (
          <div key={i} data-part="group" role="group" aria-label={group.label}>
            <span data-part="group-label" aria-hidden="true">
              {group.label}
            </span>
            {group.items.map((item, j) => (
              <Result key={j} item={item} hasMenu={first.hasMenu} hasEnter={first.hasEnter} />
            ))}
          </div>
        ))}
      </div>
      <p data-part="cut" aria-hidden="true" hidden={first.cut === ''}>
        {first.cut}
      </p>
    </>
  );
}

export default memo(SearchResults);
