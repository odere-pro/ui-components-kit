import { describe, expect, it } from 'vitest';
import { checkFixtures, checkVocabulary } from '../../test/contract-checks.ts';
import { composer, composerEvents, composerProblems } from './Composer.ts';

checkFixtures([composer]);
checkVocabulary([composer]);

describe('Composer: events', () => {
  it('sends, stops and attaches', () => {
    expect(composerEvents).toEqual(['send', 'stop', 'attach']);
  });
});

describe('Composer: each text that shows or is read is a real text', () => {
  it('has no problem for each fixture', () => {
    for (const fixture of Object.values(composer.fixtures))
      expect(composerProblems(fixture)).toEqual([]);
  });

  it.each(['label', 'sendLabel'])('refuses an empty %s', (name) => {
    const props = { label: 'Reply', sendLabel: 'Send', [name]: ' ' };
    expect(composerProblems(props)).toEqual([`${name}: the text is empty`]);
  });
});

describe('Q-10 Composer: a text limit has words', () => {
  const base = { label: 'Reply', sendLabel: 'Send' };

  it.each([0, -1, 2.5])('refuses a limit of %s', (maxLength) => {
    expect(composerProblems({ ...base, maxLength, limitLabel: 'Too long' })).toEqual([
      `maxLength: ${maxLength} is not a whole number above 0`,
    ]);
  });

  it('refuses a limit with no words, and words with no limit', () => {
    expect(composerProblems({ ...base, maxLength: 5 })).toEqual([
      'maxLength: a text limit needs limitLabel, so the user knows why the text stops',
    ]);
    expect(composerProblems({ ...base, limitLabel: 'Too long' })).toEqual([
      'limitLabel: there is no maxLength',
    ]);
  });
});
