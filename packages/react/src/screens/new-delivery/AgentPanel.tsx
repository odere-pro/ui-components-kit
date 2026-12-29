import { arrowUndo16, bot16, stop16 } from '@odere-pro/ui-components-kit-icons';
import AgentState from '../../components/AgentState/AgentState.tsx';
import Button from '../../components/Button/Button.tsx';
import Card from '../../components/Card/Card.tsx';
import Table from '../../components/Table/Table.tsx';
import Icon from '../../Icon.tsx';
import { wordsOf } from './words-of.ts';

const plan = [
  { name: 'from', label: 'From' },
  { name: 'to', label: 'To' },
  { name: 'day', label: 'Day' },
  { name: 'boxes', label: 'Boxes' },
];

const actions = (
  <>
    <Button label="Let agent-2 fill in the form" value="fill">
      <Icon svg={bot16} />
    </Button>
    <Button label="Stop agent-2" value="stop" hidden>
      <Icon svg={stop16} />
    </Button>
    <Button label="Put back my values" value="put-back" hidden>
      <Icon svg={arrowUndo16} />
    </Button>
  </>
);

const planRows = (
  <tbody>
    {plan.map(({ name, label }) => (
      <tr key={name}>
        <th scope="row" data-short="">
          {label}
        </th>
        <td data-short="" data-plan={name} data-empty="">
          Not set
        </td>
      </tr>
    ))}
  </tbody>
);

export default function AgentPanel() {
  return (
    <div className="new-delivery-side">
      <Card
        title="agent-2 knows what to send"
        text="Uppsala waits for box M, and Malmö has 40. The agent fills in the form, and you check it."
        level={2}
        data-agent
        actions={actions}
      >
        <AgentState state="working" label="Working" step={wordsOf('from')} hidden />
        <p className="example-small" role="status" data-result="" />
      </Card>
      <Table caption="The plan" head={['Part', 'Value']} rows={[]} rowsContent={planRows} />
    </div>
  );
}
