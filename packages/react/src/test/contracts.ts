import type { ComponentType } from 'react';
import { agentParts, components, layouts, type Contract } from '@odere-pro/ui-components-kit-core';
import manifest from '../../package.json' with { type: 'json' };

const files = import.meta.glob<{ default: ComponentType<never> }>('../components/*/*.tsx', {
  eager: true,
});

export const allContracts: readonly Contract[] = [...components, ...layouts, ...agentParts];

export const componentFiles: ReadonlyMap<string, ComponentType<never>> = new Map(
  Object.entries(files).map(
    ([path, file]) => [path.replace(/^.*\/|\.tsx$/g, ''), file.default] as const,
  ),
);

export const componentOf = (name: string): ComponentType<never> => {
  const component = componentFiles.get(name);
  if (component === undefined) throw new Error(`${name}: no component`);
  return component;
};

export const contracts = allContracts.filter(({ name }) => componentFiles.has(name));

export const waiting = allContracts
  .map(({ name }) => name)
  .filter((name) => !componentFiles.has(name));

export const isPrivate = 'private' in manifest && manifest.private === true;
