'use client';

import AgentAura from '../../../components/AgentAura/AgentAura.tsx';
import Button from '../../../components/Button/Button.tsx';
import Checkbox from '../../../components/Checkbox/Checkbox.tsx';
import Field from '../../../components/Field/Field.tsx';
import List from '../../../components/List/List.tsx';
import Select from '../../../components/Select/Select.tsx';
import CodeBlock from '../11-reading-progress/CodeBlock.tsx';
import { bindAuraExample } from './aura.ts';
import auraCode from './example/AuraField.tsx?raw';
import { useRoot, useShown } from '../../../use-root.ts';

export default function Aura() {
  const { root, ref } = useRoot<HTMLDivElement>();
  useShown(root, bindAuraExample);
  return (
    <>
      <p>
        The aura is a coloured line and a soft pulse around a control while an agent works on it. It
        moves for a short time and then stands still, so it does not take the eyes of the user from
        the text. Clear the checkbox to see each control at rest.
      </p>
      <div className="agents-aura" data-aura-example="" ref={ref}>
        <Checkbox label="The agent works" name="aura-works" checked />
        <ul>
          <li>
            <div>
              <h3>Field</h3>
              <p>The agent writes a value.</p>
            </div>
            <AgentAura stateLabel="agent-2 writes a title" working>
              <Field label="Title" name="aura-title" value="Open orders" />
            </AgentAura>
            <p data-aura-words="">agent-2 writes a title</p>
          </li>
          <li>
            <div>
              <h3>Button</h3>
              <p>The agent does what the button says.</p>
            </div>
            <AgentAura stateLabel="agent-2 applies the change" working>
              <Button label="Apply" />
            </AgentAura>
            <p data-aura-words="">agent-2 applies the change</p>
          </li>
          <li>
            <div>
              <h3>Select</h3>
              <p>The agent chooses for the user.</p>
            </div>
            <AgentAura stateLabel="agent-2 chooses a store" working>
              <Select
                label="Store"
                name="aura-store"
                value="north"
                options={[
                  { value: 'north', label: 'North' },
                  { value: 'south', label: 'South' },
                ]}
              />
            </AgentAura>
            <p data-aura-words="">agent-2 chooses a store</p>
          </li>
        </ul>
      </div>
      <p>
        Put 1 control inside an AgentAura. Do not put it around a part that shows data, such as a
        card, a table, a chart or a text. The Composer has the aura built in: give it the prop
        working, and do not put it inside an AgentAura.
      </p>
      <CodeBlock code={auraCode} what="A field with the aura" />
      <List
        items={[
          {
            text: 'Set working when the agent starts. Clear it when the agent stops, waits or has an error.',
          },
          {
            text: 'To start it, set working to true and write the stateLabel. To stop it, set working to false.',
          },
          {
            text: 'Always write near the control what the agent does. A screen reader says the stateLabel, but it does not show on the page.',
          },
          { text: 'Do not use it to decorate a page or to show that data loads.' },
        ]}
      />
    </>
  );
}
