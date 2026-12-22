import type { Fixtures } from './schema.ts';
import type { TocProps } from './Toc.types.ts';

export const tocFixtures = {
  default: {
    part: '1',
    label: 'On this part',
    items: [
      { id: 'install', label: 'Install' },
      { id: 'first-steps', label: 'First steps' },
    ],
  },
  long: {
    part: '1',
    label: 'All the sections of this part',
    items: Array.from({ length: 12 }, (_, i) => ({
      id: `long-section-${i + 1}`,
      label: `Section ${i + 1} with a long title that wraps`,
    })),
  },
} satisfies Fixtures<TocProps>;
