import type { Fixtures } from './schema.ts';
import type { VisuallyHiddenProps } from './VisuallyHidden.types.ts';

export const visuallyHiddenFixtures = {
  default: { text: 'Opens in a new tab' },
  long: { text: 'Opens in a new tab. The new tab shows the full text of the guide.' },
} satisfies Fixtures<VisuallyHiddenProps>;
