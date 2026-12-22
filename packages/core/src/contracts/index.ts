export * from './schema.ts';
export * from './coverage.ts';
export * from './attributes.ts';
export * from './ids.ts';
export * from './problems.ts';
export * from './plain-components.ts';
export * from './Badge.types.ts';
export * from './Button.types.ts';
export * from './CopyButton.types.ts';
export * from './DataTable.types.ts';
export * from './Figure.types.ts';
export * from './FilterBar.types.ts';
export * from './Kicker.types.ts';
export * from './Lead.types.ts';
export * from './Link.types.ts';
export * from './ModeSwitch.types.ts';
export * from './PartNav.types.ts';
export * from './ProgressBar.types.ts';
export * from './Table.types.ts';
export * from './Toc.types.ts';
export * from './VisuallyHidden.types.ts';
export * from './components/BarChart.ts';
export * from './components/BulletChart.ts';
export * from './components/Callout.ts';
export * from './components/ChatBubble.ts';
export * from './components/Checkbox.ts';
export * from './components/Field.ts';
export * from './components/Legend.ts';
export * from './components/Markdown.ts';
export * from './components/StatTiles.ts';
export * from './layouts/Frame.ts';
export * from './layouts/Part.ts';
export * from './layouts/Section.ts';
export * from './layouts/DocLayout.ts';
export * from './agent/index.ts';

import { plainComponents } from './plain-components.ts';
import { barChart } from './components/BarChart.ts';
import { bulletChart } from './components/BulletChart.ts';
import { callout } from './components/Callout.ts';
import { chatBubble } from './components/ChatBubble.ts';
import { checkbox } from './components/Checkbox.ts';
import { field } from './components/Field.ts';
import { legend } from './components/Legend.ts';
import { markdown } from './components/Markdown.ts';
import { statTiles } from './components/StatTiles.ts';
import { frame } from './layouts/Frame.ts';
import { part } from './layouts/Part.ts';
import { section } from './layouts/Section.ts';
import { docLayout } from './layouts/DocLayout.ts';

export const components = [
  ...plainComponents,
  barChart,
  bulletChart,
  callout,
  chatBubble,
  checkbox,
  field,
  legend,
  markdown,
  statTiles,
] as const;

export const layouts = [frame, part, section, docLayout] as const;
