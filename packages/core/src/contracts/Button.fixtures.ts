import type { Fixtures } from './schema.ts';
import type { ButtonProps } from './Button.types.ts';

export const buttonFixtures = {
  default: { label: 'Save' },
  plain: { label: 'Save', variant: 'plain' },
  seal: { label: 'Save', seal: true },
  large: { label: 'Save', large: true },
  largeSeal: { label: 'Save', large: true, seal: true },
  iconAlone: { label: 'Send', iconAlone: true },
  chip: { label: 'North', variant: 'chip', pressed: false, value: 'north' },
  pressed: { label: 'South', variant: 'chip', pressed: true, value: 'south' },
  plainPressed: { label: 'Pin', pressed: true },
  disabled: { label: 'Save', disabled: true },
  long: { label: 'Save the full text of the note and go back to the list of notes' },
  described: { label: 'Accept', describedBy: 'change-1' },
  current: { label: 'Button.astro', current: true },
  hidden: { label: 'Save', hidden: true },
} satisfies Fixtures<ButtonProps>;
