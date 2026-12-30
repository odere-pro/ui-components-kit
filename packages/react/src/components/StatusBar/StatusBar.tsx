'use client';

import '@odere-pro/ui-components-kit-css/components/kbd.css';
import '@odere-pro/ui-components-kit-css/components/status-bar.css';
import '@odere-pro/ui-components-kit-css/components/visually-hidden.css';
import type { ComponentProps, ElementType } from 'react';
import {
  givenProps,
  rootAttributes,
  statusBar,
  statusBarEvents,
  statusBarItems,
  statusBarProblems,
  statusItems,
  type StatusBarProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';
import { takeEvents, useEvents, type EventProps } from '../../events.ts';
import { useRoot, useShown } from '../../use-root.ts';

type Own = ContractProps & EventProps<'StatusBar'>;
export type StatusBarProps = Own & Omit<ComponentProps<'footer'>, keyof Own | 'children'>;

export default function StatusBar({ ref: page, ...props }: StatusBarProps) {
  const { root, ref } = useRoot(page);
  const { listeners, others } = takeEvents(statusBarEvents, props);
  const { label, items, announce, ...attributes } = givenProps(
    statusBar.props,
    checked('StatusBar', others, statusBarProblems),
  );
  const shown = statusBarItems(items);
  const own = {
    className: 'ui-status-bar',
    'data-part': 'root',
    'data-ui-status-bar': '',
    'aria-label': label,
  };
  useEvents(root, listeners);
  useShown(root, statusItems.bindStatusBar, shown.map(({ keySets }) => keySets.length).join());
  return (
    <footer {...rootAttributes(own, attributes)} ref={ref}>
      <ul role="list" data-part="list">
        {shown.map((item, index) => {
          const Control: ElementType = item.tag;
          return (
            <li key={index} {...item.root}>
              <Control {...item.attributes}>
                {item.hasMark && <span aria-hidden="true" data-part="mark" />}
                <span title={item.cutTitle}>{item.label}</span>
                {item.keySets.length > 0 && (
                  <span
                    className="ui-kbd"
                    data-part="keys"
                    data-ui-kbd={item.keySets.length > 1 ? '' : undefined}
                    aria-hidden="true"
                  >
                    {item.keySets.map(({ signs, mac }, set) => (
                      <span key={set} data-part="keys" data-ui-mac={mac} hidden={mac === 'true'}>
                        {signs.map((sign, at) => (
                          <kbd key={at} data-part="sign">
                            {sign}
                          </kbd>
                        ))}
                      </span>
                    ))}
                  </span>
                )}
              </Control>
            </li>
          );
        })}
      </ul>
      <p className="ui-visually-hidden" role="status" data-part="announce">
        {announce}
      </p>
    </footer>
  );
}
