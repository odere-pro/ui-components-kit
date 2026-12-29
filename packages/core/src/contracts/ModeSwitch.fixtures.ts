import type { Fixtures } from './schema.ts';
import type { ModeSwitchProps } from './ModeSwitch.types.ts';

export const modeSwitchFixtures = {
  default: { label: 'Dark mode' },
  shortcut: { label: 'Dark mode', shortcut: 'm' },
  long: { label: 'Show the full site in the dark mode' },
} satisfies Fixtures<ModeSwitchProps>;
