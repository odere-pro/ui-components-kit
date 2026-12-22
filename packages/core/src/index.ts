export type ClassPart = string | false | null | undefined;

export const classNames = (...parts: ClassPart[]): string =>
  parts.filter((part): part is string => typeof part === 'string' && part !== '').join(' ');

export * from './behaviours/index.ts';
export * from './contracts/index.ts';
