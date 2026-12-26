import '@odere-pro/ui-components-kit-css/components/list.css';
import type { ComponentProps, ReactNode } from 'react';
import {
  givenProps,
  list,
  listProblems,
  rootAttributes,
  type ListProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';
import { hasContent } from '../../has-content.ts';
import TaskMark from '../../list/TaskMark.tsx';

type Own = ContractProps & { itemsContent?: ReactNode };
export type ListProps = Own &
  Omit<ComponentProps<'ul'> & ComponentProps<'ol'>, keyof Own | 'children'>;

const taskOf = (done: boolean | undefined): string | undefined => {
  if (done === undefined) return undefined;
  return done ? 'done' : 'open';
};

export default function List({ itemsContent, ...props }: ListProps) {
  const {
    items = [],
    numbered = false,
    start = 1,
    spread,
    doneLabel = '',
    openLabel = '',
    ...attributes
  } = givenProps(list.props, checked('List', props, listProblems));
  const root = rootAttributes(
    {
      className: 'ui-list',
      start: numbered && start !== 1 ? start : undefined,
      'data-spread': spread === true ? '' : undefined,
    },
    attributes,
  );
  const Root = numbered ? 'ol' : 'ul';
  if (hasContent(itemsContent)) return <Root {...root}>{itemsContent}</Root>;
  return (
    <Root {...root}>
      {items.map((item, i) => (
        <li key={i} data-task={taskOf(item.checked)}>
          {item.checked !== undefined && (
            <TaskMark done={item.checked} label={item.checked ? doneLabel : openLabel} />
          )}
          {item.text}
          {item.items !== undefined && item.items.length > 0 && (
            <List items={item.items} doneLabel={doneLabel} openLabel={openLabel} />
          )}
        </li>
      ))}
    </Root>
  );
}
