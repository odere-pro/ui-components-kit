import { reactExceptions } from '../react-exceptions.ts';

export type Rename = { from: string; to: string };

const PACKAGE: Rename = { from: 'ui-components-kit-astro', to: 'ui-components-kit-react' };

const textOf = (outlined: string): string | undefined => {
  try {
    return JSON.parse(`"${outlined}"`) as string;
  } catch {
    return undefined;
  }
};

export const wordsOf = (file: string): Rename[] => [
  ...reactExceptions
    .filter(({ story }) => story === file)
    .flatMap(({ astro, react }) => {
      const [from, to] = [textOf(astro), textOf(react)];
      return from === undefined || to === undefined ? [] : [{ from, to }];
    }),
  PACKAGE,
];
