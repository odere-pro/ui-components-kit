import { inject } from 'vitest';

declare module 'vitest' {
  interface ProvidedContext {
    part: number;
    parts: number;
  }
}

export const ownPart = <Item>(items: readonly Item[]): Item[] =>
  items.filter((_, index) => index % inject('parts') === inject('part'));
