import type { Fixtures } from './schema.ts';
import type { KickerProps } from './Kicker.types.ts';

export const kickerFixtures = {
  default: { text: 'Part 1' },
  long: { text: 'Part 12 of the reference of the full guide' },
} satisfies Fixtures<KickerProps>;
