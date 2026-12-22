type Facts = readonly (readonly [string, string, string])[];

export const buttonFacts: Facts = [
  ['Height', '34 / 55', 'P × φ²'],
  ['Padding P', '13 / 21', 'CSS 12 / 20 + 1 px border'],
  ['Text', '16, weight 450, centred', 'greyscale smoothing'],
  ['Between buttons, icon to text', '8 / 13', '1 step in'],
  ['Radius', '8 / 13', '1 step in'],
  ['Second button', 'ink at 7%', 'quiet, no visible border'],
  ['Border', '1 px', 'transparent on both'],
  ['Seal look', 'a separate prop', 'plain and chip stay as they are'],
  ['Chip, turned on', 'ink fill', 'as the checked box'],
];

export const badgeFacts: Facts = [
  ['Height', '21', 'P × φ²'],
  ['Padding P', '8', 'CSS 7 + 1 px border'],
  ['Mark', '5 × 5, square', 'the colour of the state'],
  ['Mark to word', '5', '1 step in'],
  ['Text', '13, centred', ''],
  ['Radius', '5', '1 step in'],
  ['Text colour', 'ink', 'only the mark takes a state colour'],
  ['pass, fail, warn', 'mark: done, error, waiting for input', 'the colours of the states'],
  ['neutral', 'no mark', 'the text is muted ink'],
];

export const fieldFacts: Facts = [
  ['Label to field', '8', '1 step in'],
  ['Height', '34', 'as a button'],
  ['Padding P', '13', 'CSS 12 + 1 px border'],
  ['Border', '1 px, control colour', '3.35:1'],
  ['Field to help text', '5', '2 steps in'],
  ['Between fields', '13 in a card, 21 in a dialog', 'the gap of the container'],
  ['Radius', '8', ''],
];

export const cardFacts: Facts = [
  ['Padding P', '21', 'no border, fill only'],
  ['Between blocks', '13', '1 step in'],
  ['Label, title, text', '8', '2 steps in'],
  ['Radius', '13', '1 step in'],
  ['Between cards', '21', 'the column gutter'],
];

export const tableFacts: Facts = [
  ['Compact row', '34', '33 + 1 px line'],
  ['Comfortable row', '55', '54 + 1 px line'],
  ['Between columns', '13 / 21', 'P of the row size'],
  ['Header to its line', '8', 'the line colour'],
  ['Text', '16 / 26, centred', ''],
  ['Corners', 'square', ''],
];

export const dialogFacts: Facts = [
  ['Padding P', '34', ''],
  ['Title to text', '13', '2 steps in'],
  ['Text to actions', '21', '1 step in'],
  ['Between buttons', '8', 'the control rule'],
  ['Radius', '21', '1 step in'],
  ['Width', 'at most 5 columns', 'the grid'],
];
