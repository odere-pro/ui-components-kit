import { describe, expect, it } from 'vitest';
import { wordsOf } from './words.ts';

const AGENTS = 'guide/pages/09-agents/Agents.stories.ts';

describe('the words that the Astro page takes from React', () => {
  it('gives the package name to each story', () => {
    expect(wordsOf('components/Button/Button.stories.ts')).toEqual([
      { from: 'ui-components-kit-astro', to: 'ui-components-kit-react' },
    ]);
  });

  it('gives the listed texts of the story file first, with their line ends', () => {
    const words = wordsOf(AGENTS);
    expect(words.length).toBeGreaterThan(3);
    expect(words.at(-1)?.from).toBe('ui-components-kit-astro');
    expect(words.some(({ from, to }) => from.includes('\n') && to.includes('\n'))).toBe(true);
  });

  it('leaves out an exception that is not 1 text', () => {
    const words = wordsOf('guide/pages/01-principles/Principles.stories.ts');
    expect(words.every(({ from }) => !from.includes('<code>'))).toBe(true);
  });
});
