'use client';

import AgentLabel from '../../../components/AgentLabel/AgentLabel.tsx';
import AgentLine from '../../../components/AgentLine/AgentLine.tsx';
import AgentState from '../../../components/AgentState/AgentState.tsx';
import ErrorNote from '../../../components/ErrorNote/ErrorNote.tsx';
import ProgressLog from '../../../components/ProgressLog/ProgressLog.tsx';
import ToolCallCard from '../../../components/ToolCallCard/ToolCallCard.tsx';
import WorkSummary from '../../../components/WorkSummary/WorkSummary.tsx';
import PartGuide from './PartGuide.tsx';
import { agent, allSteps, callLabels, runTime, secondLogs, stateLabels } from './case-data.ts';
import { summaryTexts } from './part-data.ts';
import { bindAgentParts } from './review.ts';
import { useRoot, useShown } from '../../../use-root.ts';

const steps = secondLogs[2]?.steps ?? [];

export default function WorkParts() {
  const { root, ref } = useRoot<HTMLDivElement>();
  useShown(root, bindAgentParts);
  return (
    <div ref={ref}>
      <PartGuide
        name="AgentLabel"
        job="The name of the agent, with the word “Agent”."
        use="At the top of a log or of a block of work, so the user knows which agent it is."
        avoid="Above a text that the agent wrote. Use a ProvenanceBadge."
      >
        <AgentLabel agent={agent} label="Agent" />
      </PartGuide>
      <PartGuide
        name="AgentState"
        job="One of the 4 states, in a word and a colour."
        use="In a table or next to a name, where the user compares agents."
        avoid="For a state that is not of an agent, such as “paid”. Use a Badge."
      >
        <AgentState state="working" label={stateLabels.working} step="Compare with last month" />
        <AgentState state="done" label={stateLabels.done} />
      </PartGuide>
      <PartGuide
        name="AgentLine"
        job="Who, which state and how long, in 1 quiet line."
        use="At the top of a card that an agent made. The ChangePreview has it already."
        avoid="As a heading, or when the state must stand out. Use an AgentState."
      >
        <AgentLine
          label="Agent"
          state="waiting-for-input"
          stateLabel={stateLabels['waiting-for-input']}
          time={runTime}
        />
      </PartGuide>
      <PartGuide
        name="ProgressLog"
        job="The steps of the agent, 1 row for each step. Press a row to see the tool that ran. A row that waits or has an error shows its state in words. The other rows show an icon, and a screen reader says the word."
        use="Under the message of the agent, open while it works."
        avoid="For steps that the user must do. The log only tells what the agent did."
      >
        <ProgressLog
          label="2 steps, example"
          state="working"
          steps={steps}
          stateLabels={stateLabels}
          callLabels={callLabels}
          open
        />
      </PartGuide>
      <PartGuide
        name="ToolCallCard"
        job="One use of a tool: its name, what went in and what came out."
        use="Inside a row of the ProgressLog. The log makes it from the value call of the step."
        avoid="In the chat itself. Most users do not need it to trust the answer."
      >
        <ToolCallCard
          tool="count_rows"
          state="done"
          stateLabel={stateLabels.done}
          input="data/orders.csv"
          inputLabel={callLabels.input}
          output="58 rows: 38 open, 17 closed, 3 on hold"
          outputLabel={callLabels.output}
        />
      </PartGuide>
      <PartGuide
        name="ErrorNote"
        job="Says what went wrong and what the user can do, with 1 button for it."
        use="In the chat, under the step that stopped. The button sends the event retry, and your app runs the step again."
        avoid="For a wrong value in a form. The Field shows its own message."
      >
        <ErrorNote
          errorLabel="Error."
          message="The numbers of last month did not load. Check the network, then try again."
          buttonLabel="Try again"
        />
      </PartGuide>
      <PartGuide
        name="WorkSummary"
        job="All the work in 1 line: the time and the counts. Press it to open the log. While the log is open, the line has the fill of a chip that is on."
        use="When the agent is done. Put the closed ProgressLog directly under it."
        avoid="While the agent works. The numbers are not final, and the user wants the steps."
      >
        <div data-log-example="">
          <WorkSummary
            filesRead={3}
            filesChanged={1}
            commands={1}
            duration={runTime}
            label="Steps, example"
            texts={summaryTexts}
          />
          <ProgressLog
            label="5 steps, example"
            state="done"
            steps={allSteps}
            stateLabels={stateLabels}
            callLabels={callLabels}
          />
        </div>
      </PartGuide>
    </div>
  );
}
