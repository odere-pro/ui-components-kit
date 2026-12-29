import type { Fixtures } from './schema.ts';
import type { FigureProps } from './Figure.types.ts';

const SRC =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='80'%3E%3Crect width='160' height='80' fill='gray'/%3E%3C/svg%3E";

export const figureFixtures = {
  default: { src: SRC, alt: 'The steps of one order', caption: 'Figure 1: the steps.' },
  noCaption: { src: SRC, alt: 'A drawing with no caption' },
  long: {
    src: SRC,
    alt: 'A drawing of the steps of one order from the cart to the door',
    caption:
      'Figure 2: the steps of one order. The order goes through each step in turn, and each step writes its result before the next step starts.',
  },
  wide: {
    src: SRC,
    alt: 'The steps of one order, from the cart to the door',
    caption: 'Figure 5: the steps in detail.',
    wide: true,
  },
  large: {
    src: SRC,
    alt: 'The steps of one order, from the cart to the door',
    caption: 'Figure 6: the steps of one order.',
    openLabel: 'Open large',
    closeLabel: 'Close',
  },
} satisfies Fixtures<FigureProps>;
