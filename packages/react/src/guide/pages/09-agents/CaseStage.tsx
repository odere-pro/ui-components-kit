import { Fragment } from 'react';
import AgentLabel from '../../../components/AgentLabel/AgentLabel.tsx';
import ChangePreview from '../../../components/ChangePreview/ChangePreview.tsx';
import ChatBubble from '../../../components/ChatBubble/ChatBubble.tsx';
import Composer from '../../../components/Composer/Composer.tsx';
import ErrorNote from '../../../components/ErrorNote/ErrorNote.tsx';
import ProgressLog from '../../../components/ProgressLog/ProgressLog.tsx';
import ProvenanceBadge from '../../../components/ProvenanceBadge/ProvenanceBadge.tsx';
import WorkSummary from '../../../components/WorkSummary/WorkSummary.tsx';
import {
  agent,
  allSteps,
  callLabels,
  diffLines,
  firstLogs,
  messages,
  runTime,
  secondLogs,
  stateLabels,
  type CaseLog,
} from './case-data.ts';

const last = 10;
const labels = { stateLabels, callLabels };
const logGroups = [
  { from: 2, logs: firstLogs },
  { from: 5, logs: secondLogs },
];
const nameOf = ({ steps }: CaseLog) => `${steps.length} ${steps.length === 1 ? 'step' : 'steps'}`;

export default function CaseStage() {
  return (
    <div className="case-stage" data-case-stage="">
      <div
        className="case-chat"
        data-case-chat=""
        role="log"
        aria-label="Chat with the agent"
        tabIndex={0}
      >
        <p className="case-empty" data-from="1" data-to="1">
          The chat is empty. Write a task to start.
        </p>
        <div data-from="2" data-to={last} hidden>
          <ChatBubble author="You" isNew>
            <p data-case-said="1">{messages[1]}</p>
          </ChatBubble>
        </div>
        {logGroups.map(({ from, logs }, group) => (
          <Fragment key={from}>
            {group === 1 && (
              <>
                <div className="case-message" data-from="4" data-to={last} hidden>
                  <span id="case-question">
                    <ProvenanceBadge label="Written by" agent={agent} />
                  </span>
                  <p aria-describedby="case-question">
                    3 orders are on hold. Do I count them as open?
                  </p>
                </div>
                <div data-from="5" data-to={last} hidden>
                  <ChatBubble author="You" isNew>
                    <p data-case-said="4">{messages[4]}</p>
                  </ChatBubble>
                </div>
              </>
            )}
            <div className="case-log" data-from={from} data-to="9" hidden>
              <AgentLabel agent={agent} label="Agent" />
              {logs.map((log) => (
                <div
                  key={log.from}
                  data-from={log.from}
                  data-to={log.to}
                  data-open-first={log.openFirst === true ? '' : undefined}
                >
                  <ProgressLog
                    label={nameOf(log)}
                    state={log.state}
                    steps={log.steps}
                    {...labels}
                    open
                  />
                </div>
              ))}
            </div>
          </Fragment>
        ))}
        <div data-from="6" data-to="6" hidden>
          <ErrorNote
            errorLabel="Error."
            message="The numbers of last month did not load. Check the network, then try again."
            detail="data/archive.csv, after 30 s"
            buttonLabel="Try again"
          />
        </div>
        <div data-from="8" data-to={last} hidden>
          <ChangePreview
            agentLine={{ label: 'Agent', stateLabels, time: runTime }}
            title="Count only the open orders"
            file="src/report.ts"
            lines={diffLines}
            applyLabel="Apply"
            discardLabel="Discard"
            acceptedText="Applied"
            rejectedText="Discarded"
            removedText="Removed"
            addedText="Added"
          />
        </div>
        <div className="case-message" data-from="10" data-to={last} hidden>
          <span id="case-reply">
            <ProvenanceBadge label="Written by" agent={agent} />
          </span>
          <p aria-describedby="case-reply">
            The report now counts only the open orders: 38 for last week.
          </p>
          <div>
            <WorkSummary
              filesRead={3}
              filesChanged={1}
              commands={1}
              duration={runTime}
              label="Steps"
              texts={{
                filesRead: '{count} files read',
                filesChanged: '{count} file changed',
                commands: '{count} command',
              }}
            />
            <ProgressLog label="5 steps" state="done" steps={allSteps} {...labels} />
          </div>
        </div>
      </div>
      <Composer
        label="Message to the agent"
        placeholder="Write a task for the agent"
        sendLabel="Send"
        stopLabel="Stop the agent"
      />
    </div>
  );
}
