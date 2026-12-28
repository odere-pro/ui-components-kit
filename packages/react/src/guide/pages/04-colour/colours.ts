import type { AgentStateName } from '@odere-pro/ui-components-kit-core';
import { tokensOf } from '../../kit/tokens.ts';

export const seal = [
  {
    colour: 'seal',
    name: 'Seal',
    note: 'The fill of the main button, the underline of a link and the 1 value that matters in a chart.',
  },
  {
    colour: 'on-seal',
    name: 'On seal',
    note: 'Text and icons on a seal fill. Use it nowhere else.',
  },
] as const;

export const texts = [
  { colour: 'text', name: 'Text', note: 'Headings, body text and each number that people read.' },
  {
    colour: 'muted',
    name: 'Muted',
    note: 'Text that helps but does not lead: a label, a caption, a time.',
  },
] as const;

export const grounds = [
  { colour: 'page', name: 'Page', note: 'The background of the whole page.' },
  { colour: 'surface', name: 'Surface', note: 'The background of a card, a panel or a dialog.' },
  { colour: 'side', name: 'Side', note: 'The background of the column with the navigation.' },
  {
    colour: 'fill-quiet',
    name: 'Quiet fill',
    note: 'The background of a normal button. The colour below shows through it.',
  },
] as const;

export const edges = [
  {
    colour: 'line',
    name: 'Line',
    note: 'The line between 2 rows or 2 blocks. Decoration only: the page must work without it.',
  },
  {
    colour: 'subtle',
    name: 'Subtle',
    note: 'The edge of a field, a check box or another control. Not for text.',
  },
  {
    colour: 'strong',
    name: 'Strong',
    note: 'The edge that marks the item that the user selected.',
  },
  { colour: 'focus', name: 'Focus', note: 'The ring around the control that the keyboard is on.' },
] as const;

export const agentStates: readonly {
  state: AgentStateName;
  label: string;
  when: string;
  full: string;
  wash: string;
}[] = [
  {
    state: 'working',
    label: 'Working',
    when: 'The agent does something now.',
    full: 'The small square.',
    wash: 'Behind the word.',
  },
  {
    state: 'waiting-for-input',
    label: 'Waiting for input',
    when: 'The agent stopped, and the user must answer.',
    full: 'The small square.',
    wash: 'Behind the words.',
  },
  {
    state: 'error',
    label: 'Error',
    when: 'The agent stopped, because something failed.',
    full: 'The icon of an ErrorNote. The state itself has its icon in the text colour.',
    wash: 'Behind a removed line of a change. The state itself has no wash.',
  },
  {
    state: 'done',
    label: 'Done',
    when: 'The agent has finished the task.',
    full: 'The small square.',
    wash: 'Behind the word, and behind an added line of a change.',
  },
];

export const codes = [
  {
    colour: 'code-option',
    name: 'Option',
    note: 'An option of a command, such as --all. Code in a sentence has this colour too.',
  },
  {
    colour: 'code-name',
    name: 'Name',
    note: 'A key, a keyword or the name of a variable.',
  },
  { colour: 'code-string', name: 'String', note: 'A string or a value.' },
  { colour: 'code-comment', name: 'Comment', note: 'A comment in the code.' },
] as const;

export const series = tokensOf('color')
  .filter((path) => path.startsWith('color.series.'))
  .map((path, index) => ({
    colour: path.replace(/^color\./, ''),
    name: `Series ${String(index + 1)}`,
  }));

export const textPairs = [
  { text: 'text', ground: 'page', pair: 'Body text on the page' },
  { text: 'muted', ground: 'page', pair: 'A caption on the page' },
  { text: 'muted', ground: 'surface', pair: 'A label on a card' },
  { text: 'muted', ground: 'side', pair: 'A link in the navigation' },
  { text: 'text', ground: 'fill-quiet', pair: 'The label of a quiet button' },
  { text: 'on-seal', ground: 'seal', pair: 'The label of the seal button' },
] as const;

export const markPairs = [
  { text: 'subtle', ground: 'page', pair: 'The edge of a field' },
  { text: 'focus', ground: 'page', pair: 'The focus ring' },
  { text: 'seal', ground: 'page', pair: 'The marked bar of a chart' },
  { text: 'agent-error', ground: 'page', pair: 'The error icon' },
] as const;
