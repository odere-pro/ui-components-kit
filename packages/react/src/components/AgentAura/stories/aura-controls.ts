type AuraControl = { state: string; disables: boolean };

export const auraControls = {
  Button: { state: 'agent-2 writes a summary', disables: true },
  SealButton: { state: 'agent-2 applies the change', disables: true },
  Field: { state: 'agent-2 writes a title', disables: true },
  TextArea: { state: 'agent-2 writes a question', disables: true },
  FileField: { state: 'agent-2 adds a file', disables: true },
  Slider: { state: 'agent-2 sets the number of agents', disables: true },
  Select: { state: 'agent-2 chooses a model', disables: true },
  MultiSelect: { state: 'agent-2 chooses the stores', disables: true },
  Autocomplete: { state: 'agent-2 finds the city', disables: true },
  Checkbox: { state: 'agent-2 runs the tests', disables: true },
  Option: { state: 'agent-2 chooses the day', disables: true },
  Menu: { state: 'agent-2 moves the report', disables: false },
  Composer: { state: 'agent-2 is writing a reply', disables: false },
} as const satisfies Record<string, AuraControl>;

export type AuraControlName = keyof typeof auraControls;
