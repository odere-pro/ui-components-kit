import './colour.css';
import AgentState from '../../../components/AgentState/AgentState.tsx';
import KitSwatch from '../../kit/KitSwatch.tsx';
import BothModes from './BothModes.tsx';
import { agentStates } from './colours.ts';

export default function States() {
  return (
    <div className="colour-states">
      {agentStates.map(({ state, label, when, full, wash }) => (
        <div key={state}>
          <div className="colour-state-head">
            <AgentState state={state} label={label} />
            <p>{when}</p>
          </div>
          <div className="colour-swatch">
            <KitSwatch colour={`agent-${state}`} name="Full colour" note={full} />
            <BothModes colour={`agent-${state}`} />
          </div>
          <div className="colour-swatch">
            <KitSwatch colour={`agent-${state}-wash`} name="Wash" note={wash} />
            <BothModes colour={`agent-${state}-wash`} />
          </div>
        </div>
      ))}
    </div>
  );
}
