import type { Contract, Field, Shape } from '@odere-pro/ui-components-kit-core';

export interface PropRow {
  readonly name: string;
  readonly type: string;
  readonly fallback: string;
}

const text = (value: string): string => `'${value}'`;

export const typeText = (field: Field): string => {
  switch (field.type) {
    case 'enum':
      return field.values.map(text).join(' | ');
    case 'list': {
      const item = typeText(field.of);
      return field.of.type === 'enum' ? `(${item})[]` : `${item}[]`;
    }
    case 'map':
      return `Record<string, ${typeText(field.of)}>`;
    case 'shape':
      return shapeText(field.fields);
    default:
      return field.type;
  }
};

const shapeText = (fields: Shape): string =>
  `{ ${Object.entries(fields)
    .map(([name, field]) => `${name}${field.optional ? '?' : ''}: ${typeText(field)}`)
    .join('; ')} }`;

export const propRows = (contract: Contract): PropRow[] =>
  Object.entries(contract.props).map(([name, field]) => ({
    name,
    type: typeText(field),
    fallback: field.optional ? 'optional' : 'required',
  }));
