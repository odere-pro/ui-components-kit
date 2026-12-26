'use client';

import { useState } from 'react';
import AgentAura from '@odere-pro/ui-components-kit-react/AgentAura';
import Button from '@odere-pro/ui-components-kit-react/Button';
import Field from '@odere-pro/ui-components-kit-react/Field';

export default function AgentAuraExample() {
  const [working, setWorking] = useState(false);
  const write = () => {
    setWorking(true);
    console.log('Start the agent here');
    setTimeout(() => setWorking(false), 3000);
  };
  return (
    <>
      <AgentAura working={working} stateLabel="agent-2 writes a title">
        <Field
          label="Title"
          name="title"
          value="Open orders"
          help={working ? 'agent-2 writes a title' : 'The agent can write a title for you'}
        />
      </AgentAura>
      <Button label="Let the agent write" onClick={write} />
    </>
  );
}
