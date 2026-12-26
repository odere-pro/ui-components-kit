import { memo } from 'react';
import type { GivenGroup } from '@odere-pro/ui-components-kit-core';
import Icon from '../../../Icon.tsx';
import { iconNamed } from '../../../icon-named.ts';

export type FirstResults = {
  groups: readonly GivenGroup[];
  isEmpty: boolean;
  text: string | undefined;
  noMessage: boolean;
};

type Props = { listId: string; label: string; first: FirstResults };

function ResultIcon({ name }: { name: string | undefined }) {
  const svg = name === undefined ? undefined : iconNamed(name, 16);
  return svg === undefined ? null : <Icon svg={svg} />;
}

function Result({ item }: { item: GivenGroup['items'][number] }) {
  const Element = item.href === undefined ? 'button' : 'a';
  const target =
    item.href === undefined
      ? { type: 'button' as const, 'data-value': item.value ?? item.label }
      : { href: item.href };
  return (
    <Element
      {...target}
      data-part="result"
      data-filter={item.filter}
      role="option"
      aria-selected="false"
      tabIndex={-1}
    >
      <ResultIcon name={item.icon} />
      <span data-part="words">
        <span data-part="name">{item.label}</span>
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
    </Element>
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
              <Result key={j} item={item} />
            ))}
          </div>
        ))}
      </div>
    </>
  );
}

export default memo(SearchResults);
