import type { Fixtures } from './schema.ts';
import type { ButtonProps } from './Button.types.ts';

export const buttonFixtures = {
  default: { label: 'Save' },
  plain: { label: 'Save', variant: 'plain' },
  chip: { label: 'North', variant: 'chip', pressed: false, value: 'north' },
  pressed: { label: 'South', variant: 'chip', pressed: true, value: 'south' },
  disabled: { label: 'Save', disabled: true },
  long: { label: 'Save the full text of the note and go back to the list of notes' },
} satisfies Fixtures<ButtonProps>;
