import { describe, expect, it } from 'vitest';
import { agentParts, components, layouts, plainComponents } from './index.ts';
import { checkFixtures, checkVocabulary, termsOf } from '../test/contract-checks.ts';

const plainNames = [
  'Badge',
  'Button',
  'CopyButton',
  'DataTable',
  'Figure',
  'FilterBar',
  'Kicker',
  'Lead',
  'Link',
  'ModeSwitch',
  'PartNav',
  'ProgressBar',
  'Table',
  'Toc',
  'VisuallyHidden',
];

describe('C-2a contracts of the 15 components that are not charts', () => {
  it('has one contract for each of the 15 names', () => {
    expect(plainComponents.map((c) => c.name).sort()).toEqual([...plainNames].sort());
    expect(plainComponents.every((c) => c.group === 'component')).toBe(true);
  });

  it('keeps the 4 charts apart from the 15', () => {
    expect(components).toHaveLength(19);
  });

  it('has one contract for each component term, except ToolCallCard, which has no contract yet', () => {
    const names = [...components, ...agentParts].map((c) => c.name);
    expect(names.sort()).toEqual(
      termsOf('component')
        .filter((t) => t !== 'ToolCallCard')
        .sort(),
    );
    expect(termsOf('component')).toContain('ToolCallCard');
  });

  it('has one contract for each layout of the vocabulary', () => {
    expect(layouts.map((c) => c.name).sort()).toEqual(termsOf('layout').sort());
  });

  describe('fixtures', () => {
    checkFixtures(plainComponents);
  });

  describe('vocabulary', () => {
    checkVocabulary(plainComponents);
  });

  describe('M-1: an icon alone has a text label', () => {
    const withIcon = plainComponents.filter((c) => c.iconAlone !== undefined);

    it('names the components with an icon alone', () => {
      expect(withIcon.map((c) => c.name).sort()).toEqual(['Button', 'CopyButton', 'ModeSwitch']);
    });

    it.each(withIcon.map((c) => [c.name, c] as const))(
      '%s: each label prop is a required string',
      (_, c) => {
        const labels: readonly string[] = c.iconAlone ?? [];
        expect(labels.length).toBeGreaterThan(0);
        for (const name of labels) {
          const field: { type: string; optional: boolean } | undefined = (
            c.props as Record<string, { type: string; optional: boolean }>
          )[name];
          expect(field).toEqual({ type: 'string', optional: false });
        }
      },
    );
  });
});
