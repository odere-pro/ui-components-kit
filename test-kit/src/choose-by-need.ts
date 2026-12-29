import { agentParts, layouts } from '@odere-pro/ui-components-kit-core';
import groups from '../../packages/core/advice/needs.json' with { type: 'json' };

const KEBAB = [
  'ButtonGroup',
  'CardGrid',
  'CheckboxGroup',
  'ErrorSummary',
  'FileField',
  'MultiSelect',
  'OptionGroup',
  'TextArea',
];
const has = (parts: readonly { name: string }[], name: string): boolean =>
  parts.some((part) => part.name === name);
const groupOf = (name: string): string => {
  if (has(agentParts, name)) return 'agent-parts';
  return has(layouts, name) ? 'layouts' : 'components';
};
const nameOf = (name: string): string =>
  (KEBAB.includes(name) ? name.replace(/\B[A-Z]/g, '-$&') : name).toLowerCase();

export const storyOf = (name: string): string =>
  name === 'AgentAura'
    ? 'components-agentaura-control--button'
    : `${groupOf(name)}-${nameOf(name)}--default`;

export const chooseHead = ['The need', 'Component', 'What sets it apart'];

export const chooseGroups = groups.map(({ title, rows }) => ({
  id: title.toLowerCase().replaceAll(/[^a-z]+/g, '-'),
  title,
  rows: rows.map((row) => ({ ...row, href: `./?path=/story/${storyOf(row.use)}` })),
}));
