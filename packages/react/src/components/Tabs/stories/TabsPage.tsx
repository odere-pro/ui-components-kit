import { useState } from 'react';
import type { TabsProps } from '@odere-pro/ui-components-kit-core';
import Button from '../../Button/Button.tsx';
import Tabs from '../Tabs.tsx';

type Props = TabsProps & { action?: string; refuses?: boolean };

export default function TabsPage({ action, refuses = false, items, current, ...tabs }: Props) {
  const [closed, setClosed] = useState<string[]>([]);
  const [chosen, setChosen] = useState<string>();
  const open = items.filter(({ value }) => !closed.includes(value));
  const asked = chosen ?? current;
  const shown = open.some(({ value }) => value === asked) ? asked : undefined;
  return (
    <div data-tabs-page="" data-refuses={String(refuses)}>
      <Tabs
        {...tabs}
        items={open}
        current={shown}
        onChooseTab={(event) => setChosen(event.detail.value)}
        onCloseTab={(event) => {
          if (refuses) event.preventDefault();
          else setClosed((before) => [...before, event.detail.value]);
        }}
        actions={action === undefined ? undefined : <Button label={action} />}
      />
      {open.map(
        ({ panel, label, value }) =>
          panel && (
            <div key={value} id={panel} style={{ paddingBlock: 'var(--ui-space-5)' }}>
              {`The view ${label} of the store.`}
            </div>
          ),
      )}
    </div>
  );
}
