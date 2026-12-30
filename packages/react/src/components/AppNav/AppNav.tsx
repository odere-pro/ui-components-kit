'use client';

import '@odere-pro/ui-components-kit-css/components/app-nav.css';
import { useId, type ComponentProps, type ElementType, type ReactNode } from 'react';
import {
  appNav,
  appNavEvents,
  appNavGroups,
  appNavItems,
  appNavList,
  appNavProblems,
  appNavTwin,
  givenProps,
  partId,
  rootAttributes,
  type AppNavEntry,
  type AppNavProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { chevronDown16, navigation16 } from '@odere-pro/ui-components-kit-icons';
import { checked } from '../../checked.ts';
import { takeEvents, useEvents, type EventProps } from '../../events.ts';
import { hasContent } from '../../has-content.ts';
import Icon from '../../Icon.tsx';
import { iconNamed, missingIcons } from '../../icon-named.ts';
import { useRoot, useShown } from '../../use-root.ts';
import Button from '../Button/Button.tsx';

type Own = ContractProps & EventProps<'AppNav'> & { end?: ReactNode };
export type AppNavProps = Own & Omit<ComponentProps<'nav'>, keyof Own | 'children'>;

const problemsOf = (given: ContractProps): string[] => [
  ...appNavProblems(given),
  ...missingIcons(givenProps(appNav.props, given).items ?? [], 20),
];

export default function AppNav({ end, ref: page, ...props }: AppNavProps) {
  const uid = useId();
  const list = partId('app-nav', 'list', uid);
  const groupId = partId('app-nav', 'group', uid);
  const moreList = partId('app-nav', 'more', uid);
  const { root, ref } = useRoot(page);
  const { listeners, others } = takeEvents(appNavEvents, props);
  const { label, appName, menuLabel, moreLabel, items, ...attributes } = givenProps(
    appNav.props,
    checked('AppNav', others, problemsOf),
  );
  const shown = appNavItems(items);
  useEvents(root, listeners);
  useShown(root, appNavList.bindAppNav, String(moreLabel !== undefined));
  const current = items.find((item) => item.current === true);
  const own = {
    className: 'ui-app-nav',
    'aria-label': label,
    'data-part': 'root',
    'data-ui-app-nav': '',
  };
  return (
    <nav {...rootAttributes(own, attributes)} ref={ref}>
      {appName !== undefined && <p data-part="app-name">{appName}</p>}
      <Button
        label={menuLabel}
        iconAlone
        hidden
        data-part="menu-button"
        aria-expanded="false"
        aria-controls={list}
      >
        <Icon svg={navigation16} />
      </Button>
      {current && (
        <p data-part="page-name" aria-hidden="true">
          {current.label}
        </p>
      )}
      <ul id={list} role="list" data-part="list">
        {appNavGroups(shown).map((group, at) => {
          const name = `${groupId}-${String(at)}`;
          return group.label === undefined ? (
            <NavLinks key={at} items={group.items} />
          ) : (
            <li key={at} data-part="group">
              <p id={name}>{group.label}</p>
              <ul role="list" aria-labelledby={name}>
                <NavLinks items={group.items} />
              </ul>
            </li>
          );
        })}
      </ul>
      {moreLabel !== undefined && (
        <div data-part="more" hidden>
          <Button
            label={moreLabel}
            data-part="more-button"
            aria-expanded="false"
            aria-controls={moreList}
          >
            <Icon svg={chevronDown16} />
          </Button>
          <ul id={moreList} role="list" data-part="more-list">
            {shown.map((item, i) => (
              <li key={i} hidden>
                <Entry item={item} attributes={appNavTwin(item)} />
              </li>
            ))}
          </ul>
        </div>
      )}
      {hasContent(end) && <div data-part="end">{end}</div>}
    </nav>
  );
}

function NavLinks({ items }: { items: AppNavEntry[] }) {
  return items.map((item, i) => (
    <li key={i}>
      <Entry item={item} attributes={item.attributes} />
    </li>
  ));
}

function Entry({ item, attributes }: { item: AppNavEntry; attributes: object }) {
  const Control: ElementType = item.tag;
  const svg = item.icon === undefined ? undefined : iconNamed(item.icon, 20);
  return (
    <Control {...attributes}>
      {svg !== undefined && (
        <span aria-hidden="true" data-part="icon">
          <Icon svg={svg} />
        </span>
      )}
      <span>{item.label}</span>
      {item.count !== undefined && (
        <>
          {' '}
          <span data-part="count">{item.count}</span>
        </>
      )}
    </Control>
  );
}
