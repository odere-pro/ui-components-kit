'use client';

import '@odere-pro/ui-components-kit-css/components/tabs.css';
import { useId, type ComponentProps, type ElementType, type ReactNode } from 'react';
import {
  givenProps,
  partId,
  rootAttributes,
  tabList,
  tabs,
  tabsEvents,
  tabsForm,
  tabsProblems,
  type TabsProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { dismiss16 } from '@odere-pro/ui-components-kit-icons';
import { checked } from '../../checked.ts';
import { takeEvents, useEvents, type EventProps } from '../../events.ts';
import { hasContent } from '../../has-content.ts';
import Icon from '../../Icon.tsx';
import { iconNamed, missingIcons } from '../../icon-named.ts';
import { useRoot, useShown } from '../../use-root.ts';

type Own = ContractProps & EventProps<'Tabs'> & { actions?: ReactNode };
export type TabsProps = Own & Omit<ComponentProps<'div'>, keyof Own | 'children'>;

const problemsOf = (given: ContractProps): string[] => [
  ...tabsProblems(given),
  ...missingIcons(givenProps(tabs.props, given).items ?? [], 16),
];

export default function Tabs({ actions, ref: page, ...props }: TabsProps) {
  const id = partId('tabs', 'tab', useId());
  const { root, ref } = useRoot(page);
  const { listeners, others } = takeEvents(tabsEvents, props);
  const { label, items, current, closeHint, closeLabel, ...attributes } = givenProps(
    tabs.props,
    checked('Tabs', others, problemsOf),
  );
  const form = tabsForm({ label, items, current }, id);
  const Root: ElementType = form.tags.root;
  const Row: ElementType = form.tags.row;
  const Item: ElementType = form.tags.item;
  const Tab: ElementType = form.tags.tab;
  useEvents(root, listeners);
  useShown(root, tabList.bindTabs, form.tags.root);
  return (
    <Root {...rootAttributes({ className: 'ui-tabs', ...form.root }, attributes)} ref={ref}>
      <Row {...form.row}>
        {items.map((item, index) => (
          <Item key={item.value} {...form.item}>
            <Tab {...form.tabs[index]?.attributes} tabIndex={form.tabs[index]?.stop}>
              <TabIcon name={item.icon} />
              <span title={item.label}>{item.label}</span>
              {item.count !== undefined && (
                <>
                  {' '}
                  <span data-part="count">{item.count}</span>
                </>
              )}
            </Tab>
            {item.closable === true && (
              <button
                type="button"
                data-part="close"
                title={closeLabel}
                aria-hidden="true"
                tabIndex={-1}
              >
                <Icon svg={dismiss16} />
              </button>
            )}
          </Item>
        ))}
      </Row>
      {form.hint !== undefined && (
        <span id={form.hint} hidden>
          {closeHint}
        </span>
      )}
      {hasContent(actions) && <div data-part="actions">{actions}</div>}
    </Root>
  );
}

function TabIcon({ name }: { name: string | undefined }) {
  const svg = name === undefined ? undefined : iconNamed(name, 16);
  return svg === undefined ? null : <Icon svg={svg} />;
}
