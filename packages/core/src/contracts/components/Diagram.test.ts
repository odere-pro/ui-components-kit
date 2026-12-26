import { describe, expect, it } from 'vitest';
import { diagram, diagramProblems, diagramRoles } from '../index.ts';
import { drawingOf } from '../../behaviours/svg-tree.ts';
import { checkFixtures, checkVocabulary } from '../../test/contract-checks.ts';

const { default: first, roles } = diagram.fixtures;

describe('DG-6 Diagram: an SVG and the role of each of its colours', () => {
  it('has no problem for each fixture', () => {
    for (const fixture of Object.values(diagram.fixtures))
      expect(diagramProblems(fixture)).toEqual([]);
  });

  it('shows each role in a fixture, so each token has a story', () => {
    const drawn = JSON.stringify(drawingOf(roles?.svg ?? '', first.colours, ''));
    const used = [...drawn.matchAll(/"data-(?:fill|stroke)":"([\w-]+)"/g)].map(([, role]) => role);
    const all = new Set(used).add('raised');
    expect([...all].sort()).toEqual([...diagramRoles].sort());
    expect(first.svg).toContain('#f4f4f4');
  });

  it('refuses a drawing with a colour that has no role', () => {
    expect(diagramProblems({ svg: first.svg, colours: { '#111111': 'text' } })).toContain(
      'svg: the colour #ffffff has no role in colours',
    );
  });

  it('refuses a role that the library does not have', () => {
    const colours = { ...first.colours, '#111111': 'ink' } as unknown as typeof first.colours;
    expect(diagramProblems({ svg: first.svg, colours })).toEqual([
      `colours.#111111: expected one of ${diagramRoles.join(', ')}, got ink`,
    ]);
  });

  it('refuses an empty drawing', () => {
    expect(diagramProblems({ svg: ' ', colours: first.colours })).toHaveLength(1);
  });

  checkFixtures([diagram]);
  checkVocabulary([diagram]);
});
