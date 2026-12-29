import { describe, expect, it } from 'vitest';
import { components, inlineCommand, inlineCommandProblems } from '../index.ts';
import { checkFixtures, checkVocabulary } from '../../test/contract-checks.ts';

const { fixtures } = inlineCommand;
const props = ['command', 'label', 'done', 'error', 'errorLabel'] as const;

describe('DS-1 InlineCommand: a command that the user copies', () => {
  it('has the 5 props and the 2 fixtures of the spec', () => {
    expect(Object.keys(inlineCommand.props)).toEqual(props);
    expect(Object.keys(fixtures)).toEqual(['default', 'long']);
    expect(components).toContain(inlineCommand);
  });

  it('has a command of 40 characters in the fixture long, and no problem in a fixture', () => {
    expect(fixtures.long?.command).toHaveLength(40);
    for (const fixture of Object.values(fixtures))
      expect(inlineCommandProblems(fixture)).toEqual([]);
  });

  it.each(props)('refuses an empty %s', (name) => {
    expect(inlineCommandProblems({ ...fixtures.default, [name]: ' ' })).toEqual([
      `${name}: the text is empty`,
    ]);
  });

  it.each(['make check\nmake test', 'make check\r\nmake test', 'make check\n'])(
    'refuses a command with a line break: %j',
    (command) => {
      expect(inlineCommandProblems({ ...fixtures.default, command })).toEqual([
        'command: the text has a line break',
      ]);
    },
  );

  checkFixtures([inlineCommand]);
  checkVocabulary([inlineCommand]);
});
