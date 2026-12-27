export interface CaseStep {
  title: string;
  parts: string;
  why: string;
  event: string;
  handle: string;
}

export const caseSteps: readonly CaseStep[] = [
  {
    title: 'The user writes a task',
    parts: 'Composer',
    why: 'The field is always under the chat, so the user can write at any time. You can change the text.',
    event: 'No event',
    handle: 'Your app does nothing. The field grows with the text by itself.',
  },
  {
    title: 'The user sends it, and the agent starts',
    parts: 'ChatBubble, AgentLabel, ProgressLog, Composer with the aura',
    why: 'The text of the user goes to the right side. The aura and the line above the field say at once that the agent works.',
    event: 'send',
    handle:
      'Read the text from event.detail.text. Add a ChatBubble, start your agent and give the Composer a text in the prop working. The code at the end of this page shows it.',
  },
  {
    title: 'The log grows',
    parts: 'ProgressLog, with a ToolCallCard in the open row',
    why: 'Each step of the agent is 1 row. The user opens a row to see which tool ran, what went in and what came out.',
    event: 'No event',
    handle:
      'When your agent reports a step, add it to the prop steps and render the ProgressLog again.',
  },
  {
    title: 'The agent asks a question',
    parts: 'ProvenanceBadge above the question. The row says “Waiting for input”',
    why: 'The aura stops, because the agent does nothing until the user answers. The badge says who wrote the text.',
    event: 'No event',
    handle:
      'Set the state of the step to waiting-for-input. Set the prop working of the Composer to undefined.',
  },
  {
    title: 'The user answers, and the agent goes on',
    parts: 'A new ChatBubble, a new ProgressLog, the aura',
    why: 'The answer goes through the same field as the task. The user learns 1 way to talk to the agent.',
    event: 'send',
    handle: 'Send the text to the agent that waits. Do not start a new one.',
  },
  {
    title: 'The agent cannot go on',
    parts: 'ErrorNote under the row with the error',
    why: 'The note says what happened and what the user can do. The open row holds the detail for you, the developer.',
    event: 'No event',
    handle: 'Set the state of the step to error, stop the aura and show the ErrorNote.',
  },
  {
    title: 'The user tries again',
    parts: 'The error goes away, and the log and the aura go on',
    why: 'The agent starts again at the step with the error. The user does not write the task again.',
    event: 'retry',
    handle: 'Remove the ErrorNote and run the same step again.',
  },
  {
    title: 'The agent shows its change first',
    parts: 'ChangePreview',
    why: 'Nothing is written yet. The user reads the old and the new lines, and then decides.',
    event: 'No event',
    handle: 'Show the planned lines. Do not touch the file before the user decides.',
  },
  {
    title: 'The user applies the change',
    parts: 'ChangePreview with the word “Applied”',
    why: 'The buttons go away and the word stays, so the chat keeps the decision.',
    event: 'apply',
    handle: 'Write the file now. Do not ask “Are you sure?”: the user has read the change.',
  },
  {
    title: 'The case closes',
    parts: 'WorkSummary, with the closed ProgressLog under it',
    why: 'The work is over, so all steps fold into 1 line. Press the line to see them again.',
    event: 'summaryToggle',
    handle: 'Show or hide the ProgressLog, and set the prop open of the WorkSummary.',
  },
];

export const hints = {
  early: 'The agent does not need a message now. Your text stays in the field. Press Next step.',
  stop: 'The Composer sent the event “stop”. Your app stops the agent and keeps the steps that are done. Press Next step to go on.',
  discard:
    'The ChangePreview sent the event “discard”. Your app writes nothing, and the agent is done. Press Start again to see the other end.',
} as const;
