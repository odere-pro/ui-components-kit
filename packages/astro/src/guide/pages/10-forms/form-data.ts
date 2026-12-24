export const days = [
  { value: 'monday', label: 'Monday' },
  { value: 'wednesday', label: 'Wednesday' },
  { value: 'friday', label: 'Friday' },
];

export const content = [
  { value: 'open', label: 'Open orders' },
  { value: 'closed', label: 'Closed orders' },
  { value: 'hold', label: 'Orders on hold' },
];

export const invalidLabel = 'Invalid.';

export const nameField = {
  label: 'Name of the report (required)',
  name: 'report',
  help: 'The team sees this name in the list, for example “Open orders”.',
  invalidLabel,
  required: true,
};

export const emailField = {
  label: 'Work email (required)',
  name: 'email',
  type: 'email' as const,
  help: 'The report goes to this address.',
  autocomplete: 'email',
  invalidLabel,
  required: true,
};

export const faultTexts = {
  report: 'Write a name, so the team can find the report.',
  email: 'Write the full address: a name, the sign @ and the site.',
} as const;

export const formStates = [
  {
    id: 'ready',
    title: 'The user fills in the form',
    shows: 'Each field with its label above it and its help text under it.',
    why: 'Nothing is red yet. The user has not made a mistake by starting to write.',
    app: 'Nothing. The fields are native, so the browser keeps the values.',
  },
  {
    id: 'invalid',
    title: 'A value is not correct',
    shows: 'The word “Invalid.”, a message under the field and an edge in the error colour.',
    why: 'The message says what to do. The help text stays, and so does the value of the user.',
    app: 'Check all fields. Give each invalid Field its message with formMessages.setMessage, and move the focus to the first one.',
  },
  {
    id: 'sending',
    title: 'The form sends',
    shows: 'The label of the button changes to “Sending”, with a line of text next to it.',
    why: 'The user sees that the press worked, and does not press again.',
    app: 'Ignore a second press. Keep the button where it is, so the keyboard focus does not get lost.',
  },
  {
    id: 'sent',
    title: 'The form is sent',
    shows: 'A Callout in the place of the form. It says what happens next.',
    why: 'The form is gone, so nobody sends it 2 times.',
    app: 'Show the Callout and move the focus to it. Give a way to start a new form.',
  },
  {
    id: 'not-sent',
    title: 'The server does not answer',
    shows: 'An ErrorNote above the button, with “Send again”.',
    why: 'The problem is not in a field, so no field is marked. All values stay.',
    app: 'Handle the event retry of the ErrorNote: send the same values again.',
  },
] as const;

export type FormState = (typeof formStates)[number]['id'];
