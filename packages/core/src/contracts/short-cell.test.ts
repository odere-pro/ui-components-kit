import { describe, expect, it } from 'vitest';
import { CELL_LIMIT, isShortCell } from './index.ts';

describe('Table Q-19 a cell of 1 to 32 characters is short', () => {
  it('has a limit of 32 characters', () => {
    expect(CELL_LIMIT).toBe(32);
    expect(isShortCell('A note of 32 characters is short')).toBe(true);
    expect(isShortCell('A note of 33 characters can wrap.')).toBe(false);
  });

  it('is not short with no text', () => {
    for (const text of ['', ' ', '\n\t ']) expect(isShortCell(text), text).toBe(false);
  });

  it('does not count white space at the ends, and counts a run of it as 1 character', () => {
    const words = `${'a'.repeat(15)} \n\t ${'b'.repeat(16)}`;
    expect(isShortCell(`  ${words}\n`)).toBe(true);
    expect(isShortCell(`${words}b`)).toBe(false);
  });

  it('counts a sign of 2 code units as 1 character', () => {
    expect(isShortCell('📦'.repeat(32))).toBe(true);
    expect(isShortCell('📦'.repeat(33))).toBe(false);
  });
});
