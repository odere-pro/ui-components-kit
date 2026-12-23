import type { Fixtures } from './schema.ts';
import type { PartNavProps } from './PartNav.types.ts';

export const partNavFixtures = {
  default: {
    label: 'Parts',
    parts: [
      { id: 'start', number: '1', label: 'Start · 4 min' },
      { id: 'use', number: '2', label: 'Use it · 6 min' },
    ],
  },
  long: {
    label: 'All the parts',
    parts: Array.from({ length: 12 }, (_, i) => ({
      id: `long-part-${i + 1}`,
      number: `${i + 1}`,
      label: `A part with a long title · ${i + 3} min`,
    })),
  },
} satisfies Fixtures<PartNavProps>;
