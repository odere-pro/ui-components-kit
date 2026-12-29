export const values = [
  [
    'A short text, such as a name or an address',
    'Field',
    'Set type to email, url, tel or password when it fits',
  ],
  ['A number', 'Field, type number', 'Give min and max, and say them in the help text'],
  [
    'A value on a scale, when the exact number is not important',
    'Slider',
    'It shows the value next to the label',
  ],
  [
    'A day or a time',
    'Field, type date, time or datetime-local',
    'The browser shows it in the language of the user',
  ],
  ['A text of more than 1 line', 'TextArea', 'It grows with the text'],
  ['A message to an agent', 'Composer', 'See the page Agents'],
  ['1 or more files', 'FileField', 'Write the types and the largest size in the help text'],
  ['1 of a few', 'OptionGroup', 'The user sees all answers at the same time'],
  [
    '1 of a few, in a group that the page draws',
    'Option',
    'Put a fieldset with a legend around all of them',
  ],
  ['1 of many', 'Select', 'Put the most common answer first'],
  [
    'Several of a few',
    'CheckboxGroup',
    'Write “(1 or more)” in the label when an answer must be there',
  ],
  ['Several of many', 'MultiSelect', 'The panel opens only when the user needs it'],
  ['Several short texts, also new ones', 'TagField', 'Say in the help text that Enter adds a text'],
  ['On or off', 'Checkbox', 'Write the label for “on”: “Send a copy to me”'],
  ['Type and find', 'Autocomplete', 'For a list that is too long to read'],
  [
    'Act at once, with no form',
    'ButtonGroup',
    'Give each Button that stays on or off the prop pressed',
  ],
];

export const days = [
  { value: 'monday', label: 'Monday' },
  { value: 'friday', label: 'Friday' },
];

export const stores = [
  { value: 'north', label: 'North' },
  { value: 'south', label: 'South' },
  { value: 'west', label: 'West' },
];

export const cities = [
  'Göteborg',
  'Helsingborg',
  'Linköping',
  'Malmö',
  'Örebro',
  'Stockholm',
  'Uppsala',
  'Västerås',
];
