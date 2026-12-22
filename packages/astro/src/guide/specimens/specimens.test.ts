import { readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { specimens } from './index.ts';

describe('the specimens of the guide', () => {
  it('GS-1 each specimen has its own id and its own place in the guide', () => {
    const ids = specimens.map(({ id }) => id);
    expect(ids.length).toBeGreaterThan(0);
    expect(new Set(ids).size).toBe(ids.length);
    const places = specimens.map(({ section, guide, state }) => [section, guide, state].join(' '));
    expect(new Set(places).size).toBe(places.length);
  });

  it('GS-2 a specimen drawn by a component names a part of the library', () => {
    const library = new Set([
      ...readdirSync(new URL('../../components', import.meta.url)),
      ...['Icon'],
    ]);
    const others = specimens
      .filter(({ drawnBy }) => drawnBy === 'component')
      .map(({ part }) => part.split(',')[0] ?? '')
      .filter((part) => !library.has(part));
    expect(others).toEqual([]);
  });
});
