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

  it.each(['label', 'placeholder', 'sendLabel', 'stopLabel', 'attachLabel', 'working'])(
    'refuses an empty %s',
    (name) => {
      const props = { label: 'Reply', sendLabel: 'Send', [name]: ' ' };
      expect(composerProblems(props)).toEqual([`${name}: the text is empty`]);
    },
  );
});
