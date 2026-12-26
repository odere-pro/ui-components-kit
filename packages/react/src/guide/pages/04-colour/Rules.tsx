import './colour.css';
import AgentState from '../../../components/AgentState/AgentState.tsx';
import Card from '../../../components/Card/Card.tsx';
import Link from '../../../components/Link/Link.tsx';
import KitRule from '../../kit/KitRule.tsx';
import { agentStates } from './colours.ts';

const card = { title: 'Count only the open orders', text: 'The agent changed 2 files.' };

export default function Rules() {
  return (
    <>
      <KitRule
        title="Write the variable, not the code"
        text="A variable has a value for light, for dark and for each theme. A code has 1 value, so it is not correct as soon as the user changes the mode."
        use="The card reads the variable of the surface, so it is dark in the dark mode."
        avoid="The card has the code of the light mode, so it glares in the dark mode."
        useExample={
          <div className="colour-panel" data-mode="dark">
            <Card {...card} level={4} />
          </div>
        }
        avoidExample={
          <div className="colour-panel" data-mode="dark">
            <Card {...card} level={4} data-mode="light" />
          </div>
        }
      />
      <KitRule
        title="No text in the seal colour"
        text="Orange-red text looks like an error or like a link. A link has the normal text colour and a seal underline."
        use="A link in the text colour. The underline shows that you can click it."
        avoid="A sentence in the seal colour. The user cannot tell if it is a link, a warning or a price."
        useExample={
          <p className="colour-line">
            Read <Link href="#rules" label="the log of the run" />.
          </p>
        }
        avoidExample={
          <p className="colour-line" data-seal="" aria-hidden="true">
            Read the log of the run.
          </p>
        }
      />
      <KitRule
        title="A colour never stands alone"
        text="Many people do not see the difference between red and green. So a word always tells the state, and the colour only helps."
        use="Each state has its word. The square or the icon only helps."
        avoid="4 squares with no word. Which of these agents failed?"
        useExample={
          <div className="colour-row">
            {agentStates.map(({ state, label }) => (
              <AgentState key={state} state={state} label={label} />
            ))}
          </div>
        }
        avoidExample={
          <div className="colour-row" aria-hidden="true">
            {agentStates.map(({ state }) => (
              <span key={state} className="colour-square" data-state={state} />
            ))}
          </div>
        }
      />
    </>
  );
}
