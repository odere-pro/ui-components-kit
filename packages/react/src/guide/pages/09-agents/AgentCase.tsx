'use client';

import './case.css';
import { arrowClockwise16, chevronRight16, play16 } from '@odere-pro/ui-components-kit-icons';
import Button from '../../../components/Button/Button.tsx';
import CaseStage from './CaseStage.tsx';
import { bindCase } from './case.ts';
import { caseSteps } from './case-steps.ts';
import Icon from '../../../Icon.tsx';
import { useRoot, useShown } from '../../../use-root.ts';

export default function AgentCase() {
  const { root, ref } = useRoot<HTMLDivElement>();
  useShown(root, bindCase);
  return (
    <div className="agent-case" data-agent-case="" ref={ref}>
      <div className="case-side">
        <div className="kit-row" data-case-controls="" hidden>
          <Button label="Next step" value="next">
            <Icon svg={chevronRight16} />
          </Button>
          <Button label="Play" value="play">
            <Icon svg={play16} />
          </Button>
          <Button label="Start again" value="restart">
            <Icon svg={arrowClockwise16} />
          </Button>
        </div>
        <div className="case-text">
          <div role="status">
            {caseSteps.map(({ title }, index) => (
              <div
                key={title}
                className="case-title"
                data-from={index + 1}
                data-to={index + 1}
                hidden={index > 0}
              >
                <p>
                  Step {index + 1} of {caseSteps.length}
                </p>
                <h3>{title}</h3>
              </div>
            ))}
          </div>
          {caseSteps.map(({ title, parts, why, event, handle }, index) => (
            <dl
              key={title}
              className="case-step"
              data-from={index + 1}
              data-to={index + 1}
              hidden={index > 0}
            >
              <div>
                <dt>What shows</dt>
                <dd>{parts}</dd>
              </div>
              <div>
                <dt>Why</dt>
                <dd>{why}</dd>
              </div>
              <div>
                <dt>Event</dt>
                <dd>{event === 'No event' ? event : <code>{event}</code>}</dd>
              </div>
              <div>
                <dt>What your app does</dt>
                <dd>{handle}</dd>
              </div>
            </dl>
          ))}
          <p className="case-hint" role="status" data-case-hint="" />
        </div>
      </div>
      <CaseStage />
    </div>
  );
}
