import { describe, expect, it } from 'vitest';
import { fits, fixtureName, type Contract } from '../index.ts';
import { checkFixtures, checkVocabulary, termsOf } from '../../test/contract-checks.ts';
import { readTerms } from '../../test/vocabulary.ts';
import { repoFile } from '../../test/repo-file.ts';
import { agentParts, agentStates, stateLabels } from './index.ts';

const parts: readonly Contract[] = agentParts;

const a1Names = (markdown: string): string[] => {
  const section = markdown.split('## Components (A-1)')[1]?.split('\n## ')[0] ?? '';
  return [...section.matchAll(/^\| `([A-Za-z]+)` \|/gm)].map((match) => match[1] ?? '');
};

describe('C-3 contracts of the agent parts', () => {
  it('has one contract for each component of A-1, the AgentAura of A-4 and the ToolCallCard that a ProgressLog row opens', () => {
    const names = a1Names(repoFile('docs/design/agent-parts.md'));
    expect(names).toHaveLength(10);
    expect(parts.map((c) => c.name).sort()).toEqual([...names, 'AgentAura', 'ToolCallCard'].sort());
    expect(parts.every((c) => c.group === 'component')).toBe(true);
  });

  it('C-38 has a component term of vocabulary.csv for each contract', () => {
    expect(termsOf('component')).toEqual(expect.arrayContaining(parts.map((c) => c.name)));
  });

  it('uses the 4 agent states of the vocabulary, in words', () => {
    const terms = readTerms(repoFile('docs/standard/vocabulary.csv'))
      .filter((row) => row.group === 'agent-state')
      .map((row) => row.term);
    expect(terms).toHaveLength(4);
    expect([...agentStates]).toEqual(terms.map((term) => term.replaceAll(' ', '-')));
    expect(Object.values(stateLabels).map((label) => label.toLowerCase())).toEqual(terms);
  });

  it('has exactly 4 states, and each label word is a term of vocabulary.csv', () => {
    const terms = readTerms(repoFile('docs/standard/vocabulary.csv')).map((row) => row.term);
    expect(agentStates).toHaveLength(4);
    expect(Object.keys(stateLabels)).toHaveLength(4);
    for (const label of Object.values(stateLabels)) {
      expect(terms).toContain(label.toLowerCase());
    }
  });

  it.each(['AgentLabel', 'ProvenanceBadge'])(
    '%s has the required string prop agent for the agent name',
    (name) => {
      const prop = 'agent';
      expect(termsOf('anatomy')).toContain(prop);
      const contract = parts.find((c) => c.name === name);
      expect(contract?.props[prop]).toMatchObject({ type: 'string', optional: false });
      expect(contract?.props).not.toHaveProperty('name');
      const rest = { ...(contract?.fixtures.default as Record<string, unknown>) };
      delete rest[prop];
      expect(fits(contract?.props ?? {}, rest)).toContain(`props.${prop}: missing`);
    },
  );

  it.each(['AgentLine', 'AgentState', 'ProgressLog', 'TaskCard', 'ToolCallCard'])(
    '%s has a fixture for each of the 4 agent states',
    (name) => {
      const contract = parts.find((c) => c.name === name);
      const fixtures: Readonly<Record<string, { state?: unknown }>> = contract?.fixtures ?? {};
      for (const state of agentStates) {
        expect(fixtures[fixtureName(state)]?.state).toBe(state);
      }
    },
  );

  checkFixtures(parts);

  describe('vocabulary', () => {
    checkVocabulary(parts);
  });
});
