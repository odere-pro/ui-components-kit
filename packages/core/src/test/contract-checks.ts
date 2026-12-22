import { expect, it } from 'vitest';
import { fits, missingFixtures, type Contract } from '../contracts/index.ts';
import { readGroups, readTerms } from './vocabulary.ts';
import { repoFile } from './repo-file.ts';

const vocabulary = readTerms(repoFile('docs/standard/vocabulary.csv'));

const nameGroups = new Set(
  readGroups(repoFile('docs/standard/vocabulary-groups.csv'))
    .filter((row) => row.checks.split(';').some((check) => check.trim() === 'name'))
    .map((row) => row.group),
);

const termSet = new Set(vocabulary.map((row) => row.term.toLowerCase()));

const squash = (word: string): string => word.replace(/[\s_-]/g, '');

const deniedNames: readonly string[] = vocabulary
  .filter((row) => nameGroups.has(row.group))
  .flatMap((row) => row.do_not_use.split(';'))
  .map((word) => word.trim())
  .filter((word) => word !== '' && !word.includes('(') && !termSet.has(word.toLowerCase()));

const isDeniedName = (name: string): boolean =>
  deniedNames.some((word) =>
    word === word.toLowerCase()
      ? squash(word) === squash(name).toLowerCase()
      : squash(word) === squash(name),
  );

export const termsOf = (group: string): string[] =>
  vocabulary.filter((row) => row.group === group).map((row) => row.term);

export function checkFixtures(contracts: readonly Contract[]): void {
  it.each(contracts.map((c) => [c.name, c] as const))(
    '%s: has a default fixture, and each fixture fits its props',
    (_, c) => {
      expect(c.fixtures.default).toBeDefined();
      const problems = Object.entries(c.fixtures).flatMap(([name, fixture]) =>
        fits(c.props, fixture, `${c.name}.${name}`),
      );
      expect(problems).toEqual([]);
    },
  );
  it.each(contracts.map((c) => [c.name, c] as const))(
    '%s: has a fixture for each variant and state',
    (_, c) => {
      expect(missingFixtures(c)).toEqual([]);
    },
  );
}

export function checkVocabulary(
  contracts: readonly Contract[],
  termsFor: (group: string) => readonly string[] = termsOf,
): void {
  it.each(contracts.map((c) => [c.name, c] as const))(
    '%s: its name is an approved term of its group',
    (_, c) => {
      expect(termsFor(c.group)).toContain(c.name);
    },
  );
  it.each(contracts.map((c) => [c.name, c] as const))(
    '%s: no prop name is a "Do not use" word of vocabulary.csv',
    (_, c) => {
      expect(Object.keys(c.props).filter(isDeniedName)).toEqual([]);
    },
  );
}
