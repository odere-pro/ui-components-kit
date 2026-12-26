import { cssVariable } from '../../kit/tokens.ts';
import { block } from '../02-layout/code.ts';

const properties = {
  'font-size': 'size',
  'line-height': 'line-height',
  'font-weight': 'weight',
  'letter-spacing': 'letter-spacing',
};

export const linesOf = (id: string): string[] =>
  Object.entries(properties).map(
    ([property, end]) => `${property}: ${cssVariable(`type.${id}.${end}`)};`,
  );

export const roleCode = block(
  ['.my-intro {', ...linesOf('lead').map((line) => `  ${line}`), '}'],
  'css',
);
