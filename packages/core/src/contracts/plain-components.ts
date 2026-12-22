import { defineContract } from './schema.ts';
import { badgeFixtures } from './Badge.fixtures.ts';
import { badgeProps } from './Badge.types.ts';
import { buttonFixtures } from './Button.fixtures.ts';
import { buttonProps } from './Button.types.ts';
import { copyButtonFixtures } from './CopyButton.fixtures.ts';
import { copyButtonProps } from './CopyButton.types.ts';
import { dataTableFixtures } from './DataTable.fixtures.ts';
import { dataTableProps } from './DataTable.types.ts';
import { figureFixtures } from './Figure.fixtures.ts';
import { figureProps } from './Figure.types.ts';
import { filterBarFixtures } from './FilterBar.fixtures.ts';
import { filterBarProps } from './FilterBar.types.ts';
import { kickerFixtures } from './Kicker.fixtures.ts';
import { kickerProps } from './Kicker.types.ts';
import { leadFixtures } from './Lead.fixtures.ts';
import { leadProps } from './Lead.types.ts';
import { linkFixtures } from './Link.fixtures.ts';
import { linkProps } from './Link.types.ts';
import { modeSwitchFixtures } from './ModeSwitch.fixtures.ts';
import { modeSwitchProps } from './ModeSwitch.types.ts';
import { partNavFixtures } from './PartNav.fixtures.ts';
import { partNavProps } from './PartNav.types.ts';
import { progressBarFixtures } from './ProgressBar.fixtures.ts';
import { progressBarProps } from './ProgressBar.types.ts';
import { tableFixtures } from './Table.fixtures.ts';
import { tableProps } from './Table.types.ts';
import { tocFixtures } from './Toc.fixtures.ts';
import { tocProps } from './Toc.types.ts';
import { visuallyHiddenFixtures } from './VisuallyHidden.fixtures.ts';
import { visuallyHiddenProps } from './VisuallyHidden.types.ts';

export const badge = defineContract({
  name: 'Badge',
  group: 'component',
  props: badgeProps,
  fixtures: badgeFixtures,
});

export const button = defineContract({
  name: 'Button',
  group: 'component',
  iconLabels: ['label'],
  props: buttonProps,
  fixtures: buttonFixtures,
});

export const copyButton = defineContract({
  name: 'CopyButton',
  group: 'component',
  iconLabels: ['label'],
  props: copyButtonProps,
  fixtures: copyButtonFixtures,
});

export const dataTable = defineContract({
  name: 'DataTable',
  group: 'component',
  props: dataTableProps,
  fixtures: dataTableFixtures,
});

export const figure = defineContract({
  name: 'Figure',
  group: 'component',
  props: figureProps,
  fixtures: figureFixtures,
});

export const filterBar = defineContract({
  name: 'FilterBar',
  group: 'component',
  props: filterBarProps,
  fixtures: filterBarFixtures,
});

export const kicker = defineContract({
  name: 'Kicker',
  group: 'component',
  props: kickerProps,
  fixtures: kickerFixtures,
});

export const lead = defineContract({
  name: 'Lead',
  group: 'component',
  props: leadProps,
  fixtures: leadFixtures,
});

export const link = defineContract({
  name: 'Link',
  group: 'component',
  props: linkProps,
  fixtures: linkFixtures,
});

export const modeSwitch = defineContract({
  name: 'ModeSwitch',
  group: 'component',
  iconLabels: ['toDark', 'toLight'],
  props: modeSwitchProps,
  fixtures: modeSwitchFixtures,
});

export const partNav = defineContract({
  name: 'PartNav',
  group: 'component',
  props: partNavProps,
  fixtures: partNavFixtures,
});

export const progressBar = defineContract({
  name: 'ProgressBar',
  group: 'component',
  props: progressBarProps,
  fixtures: progressBarFixtures,
});

export const table = defineContract({
  name: 'Table',
  group: 'component',
  props: tableProps,
  fixtures: tableFixtures,
});

export const toc = defineContract({
  name: 'Toc',
  group: 'component',
  props: tocProps,
  fixtures: tocFixtures,
});

export const visuallyHidden = defineContract({
  name: 'VisuallyHidden',
  group: 'component',
  props: visuallyHiddenProps,
  fixtures: visuallyHiddenFixtures,
});

export const plainComponents = [
  badge,
  button,
  copyButton,
  dataTable,
  figure,
  filterBar,
  kicker,
  lead,
  link,
  modeSwitch,
  partNav,
  progressBar,
  table,
  toc,
  visuallyHidden,
] as const;
