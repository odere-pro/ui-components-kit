import AgentAura from '../../AgentAura/AgentAura.tsx';
import Button from '../../Button/Button.tsx';
import Table from '../Table.tsx';
import { agentRows, agentTable } from './agent-rows.ts';

const content = (
  <>
    <thead>
      <tr>
        {agentTable.head.map((text) => (
          <th key={text} scope="col">
            {text}
          </th>
        ))}
      </tr>
    </thead>
    <tbody>
      {agentRows.map(({ first, name, last }) => (
        <tr key={name}>
          <td>
            <AgentAura stateLabel={`agent-2 reads ${name}`} working={first}>
              <Button label="Read" />
            </AgentAura>
          </td>
          <th scope="row" data-short="">
            {name}
          </th>
          <td>
            <AgentAura stateLabel={`agent-2 packs ${name}`} working={last}>
              <Button label="Pack" />
            </AgentAura>
          </td>
        </tr>
      ))}
    </tbody>
  </>
);

export default function WorkingRow() {
  return (
    <div data-story-page="" style={{ padding: '21px' }}>
      <Table {...agentTable} rowsContent={content} />
      <p>14 orders wait.</p>
    </div>
  );
}
