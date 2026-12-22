import type { Fixtures } from './schema.ts';
import type { PartNavProps } from './PartNav.types.ts';

export const partNavFixtures = {
  default: {
    label: 'Parts',
    counter: 'Part {part} of {total}',
    parts: [
      { id: 'start', number: '1', label: '1 Start · 4 min' },
      { id: 'use', number: '2', label: '2 Use it · 6 min' },
    ],
  },
  long: {
    label: 'All the parts',
    counter: 'Part {part} of {total}',
    parts: Array.from({ length: 12 }, (_, i) => ({
      id: `long-part-${i + 1}`,
      number: `${i + 1}`,
      label: `${i + 1} A part with a long title · ${i + 3} min`,
    })),
  },
} satisfies Fixtures<PartNavProps>;
