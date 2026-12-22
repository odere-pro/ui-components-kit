import { anatomy } from './anatomy.ts';
import { charts } from './charts.ts';
import { controls } from './controls.ts';
import { pictures } from './pictures.ts';
import { inSection } from './specimen.ts';
import { states } from './states.ts';

export const components = inSection('components', [
  { id: 'section-components', drawnBy: 'page', part: 'Section', guide: '#components' },
  ...anatomy,
  ...states,
  ...controls,
  ...charts,
  ...pictures,
]);
