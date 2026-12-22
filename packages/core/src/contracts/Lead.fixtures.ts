import type { Fixtures } from './schema.ts';
import type { LeadProps } from './Lead.types.ts';

export const leadFixtures = {
  default: { text: 'One sentence that tells the reader what the part shows.' },
  long: {
    text: 'One long sentence that tells the reader what the part shows, why the part is important, and what the reader can do after each section of the part.',
  },
  onMesh: { text: 'One sentence that tells the reader what the part shows.', onMesh: true },
} satisfies Fixtures<LeadProps>;
