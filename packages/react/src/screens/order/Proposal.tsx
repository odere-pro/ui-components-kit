import { bot16 } from '@odere-pro/ui-components-kit-icons';
import AgentAura from '../../components/AgentAura/AgentAura.tsx';
import AgentState from '../../components/AgentState/AgentState.tsx';
import Button from '../../components/Button/Button.tsx';
import Card from '../../components/Card/Card.tsx';
import ProvenanceBadge from '../../components/ProvenanceBadge/ProvenanceBadge.tsx';
import Icon from '../../Icon.tsx';
import { proposal } from './stages.ts';

type Props = { store: string };

export default function Proposal({ store }: Props) {
  return (
    <>
      <Card
        title="Take box M from Malmö"
        data-stage="late"
        data-proposal
        actions={
          <>
            <AgentAura stateLabel="agent-2 asks Malmö for 12 boxes">
              <Button label="Move 12 boxes" value="moved" seal>
                <Icon svg={bot16} />
              </Button>
            </AgentAura>
            <Button label="Not now" value="later" />
          </>
        }
      >
        <div className="store-app-agent-text">
          <ProvenanceBadge label="Written by" agent="agent-2" data-origin />
          <AgentState
            state="working"
            label="Working"
            step="agent-2 asks Malmö for 12 boxes"
            data-work
            hidden
          />
          <p>{proposal}</p>
        </div>
      </Card>
      <Card
        title="12 boxes are on the way"
        data-stage="moved"
        hidden
        actions={<Button label="Undo the move" value="back" />}
      >
        <div className="store-app-agent-text">
          <ProvenanceBadge label="Written by" agent="agent-2" />
          <p>{`They leave Malmö today. ${store} packs this order when they come.`}</p>
        </div>
      </Card>
      <Card
        title="The proposal waits"
        data-stage="later"
        hidden
        actions={<Button label="Show the proposal" value="back" />}
      >
        <div className="store-app-agent-text">
          <ProvenanceBadge label="Written by" agent="agent-2" />
          <p>The agent asks again tomorrow. The order stays late until then.</p>
        </div>
      </Card>
    </>
  );
}
