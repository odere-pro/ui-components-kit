import { agents } from './agents.ts';
import { colour } from './colour.ts';
import { components } from './components.ts';
import { icons } from './icons.ts';
import { layout } from './layout.ts';
import { page } from './page.ts';
import { principles } from './principles.ts';
import { screens } from './screens.ts';
import { type } from './type.ts';
import type { Specimen } from './specimen.ts';

export const specimens: readonly Specimen[] = [
  ...page,
  ...principles,
  ...type,
  ...layout,
  ...colour,
  ...components,
  ...agents,
  ...icons,
  ...screens,
];
