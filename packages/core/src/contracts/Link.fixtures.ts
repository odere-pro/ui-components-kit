import type { Fixtures } from './schema.ts';
import type { LinkProps } from './Link.types.ts';

export const linkFixtures = {
  default: { href: '#part-1', label: 'Read the part' },
  current: { href: '#part-2', label: 'Part 2', current: true },
  external: {
    href: 'https://example.org/',
    label: 'Example site',
    external: true,
    externalHint: '(opens in a new tab)',
  },
  long: {
    href: '#part-1',
    label: 'Read the full part about each step of the order and the result of each step',
  },
} satisfies Fixtures<LinkProps>;
