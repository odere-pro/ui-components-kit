'use client';

import { useState, type ComponentProps } from 'react';
import AgentState from '@odere-pro/ui-components-kit-react/AgentState';
import Button from '@odere-pro/ui-components-kit-react/Button';

export default function AgentStateExample() {
  const [storeList, setStoreList] = useState<ComponentProps<typeof AgentState>>({
    state: 'waiting-for-input',
    label: 'Waiting for input',
  });
  return (
    <>
      <ul>
        <li>
          Weekly report: <AgentState state="working" label="Working" step="Reads the order list" />
        </li>
        <li>
          Store list: <AgentState {...storeList} />
        </li>
        <li>
          Order export: <AgentState state="error" label="Error" />
        </li>
        <li>
          Order count: <AgentState state="done" label="Done" />
        </li>
      </ul>
      <Button
        label="Approve the store list"
        onClick={() => setStoreList({ state: 'done', label: 'Done' })}
      />
    </>
  );
}
