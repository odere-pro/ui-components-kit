import { describe, expect, it } from 'vitest';
import { layouts } from '../index.ts';
import { docLayout, docLayoutProblems } from './DocLayout.ts';
import { frame, frameProblems } from './Frame.ts';
import { part, partProblems } from './Part.ts';
import { section, sectionProblems } from './Section.ts';
import { checkFixtures, checkVocabulary } from '../../test/contract-checks.ts';

const layoutContracts = [docLayout, frame, part, section] as const;
const layoutNames = ['DocLayout', 'Frame', 'Part', 'Section'];

describe('C-2c contracts of the 4 layouts', () => {
  it('has one contract for each of the 4 names', () => {
    expect(layoutContracts.map((c) => c.name).sort()).toEqual([...layoutNames].sort());
    expect(layoutContracts.every((c) => c.group === 'layout')).toBe(true);
  });

  it('puts the 4 contracts in the list of layouts', () => {
    expect(layouts).toHaveLength(4);
    for (const layout of layoutContracts) expect(layouts).toContain(layout);
  });

  describe('fixtures', () => {
    checkFixtures(layoutContracts);
  });

  describe('vocabulary', () => {
    checkVocabulary(layoutContracts);
  });
});

describe('W23-1 the heading level of a Section and a Part', () => {
  it('takes h2 and h3 for a Section, and refuses other levels', () => {
    expect(sectionProblems(section.fixtures.default)).toEqual([]);
    expect(sectionProblems(section.fixtures.inDocLayout)).toEqual([]);
    expect(sectionProblems({ id: 'a', title: 'A', level: 1 })).toEqual([
      'level: a Section title is an h2 or an h3, not an h1',
    ]);
    expect(sectionProblems({ id: 'a', title: 'A', level: 4 })).toHaveLength(1);
  });

  it('takes h1 and h2 for a Part, and refuses other levels', () => {
    expect(partProblems(part.fixtures.default)).toEqual([]);
    expect(partProblems(part.fixtures.inDocLayout)).toEqual([]);
    expect(partProblems({ ...part.fixtures.noLead, level: 3 })).toEqual([
      'level: a Part title is an h1 or an h2, not an h3',
    ]);
  });

  it('refuses an empty id and an empty title', () => {
    expect(sectionProblems({ id: ' ', title: '' })).toEqual([
      'id: the id " " is not the id of an element',
      'title: the text is empty',
    ]);
    expect(partProblems({ ...part.fixtures.noLead, id: '', title: ' ' })).toHaveLength(2);
  });

  it('L-3 refuses an id with white space, because no link can point at it', () => {
    const problem = ['id: the id "set up" is not the id of an element'];
    expect(sectionProblems({ id: 'set up', title: 'Set up' })).toEqual(problem);
    expect(partProblems({ ...part.fixtures.noLead, id: 'set up' })).toEqual(problem);
  });
});

describe('W23-2 the names of the Frame', () => {
  it('takes each fixture, and refuses an empty name or skip text', () => {
    for (const fixture of Object.values(frame.fixtures)) expect(frameProblems(fixture)).toEqual([]);
    expect(frameProblems({ leftLabel: ' ', rightLabel: '', skipLabel: '' })).toEqual([
      'leftLabel: the text is empty',
      'rightLabel: the text is empty',
      'skipLabel: the text is empty',
    ]);
  });

  it('S-1 needs a name for the right slot only when that slot has content', () => {
    expect(frameProblems({ leftLabel: 'Site' })).toEqual([]);
    expect(frameProblems({ leftLabel: 'Site' }, true)).toEqual([
      'rightLabel: a right slot with content needs a name',
    ]);
    expect(frameProblems({ leftLabel: 'Site', rightLabel: 'On this page' }, true)).toEqual([]);
  });
});

describe('W23-4 the props of the DocLayout', () => {
  it('takes each fixture, and refuses an empty title, name or skip text', () => {
    for (const fixture of Object.values(docLayout.fixtures))
      expect(docLayoutProblems(fixture)).toEqual([]);
    expect(
      docLayoutProblems({ title: ' ', leftLabel: '', rightLabel: 'R', skipLabel: '' }),
    ).toEqual([
      'title: the text is empty',
      'leftLabel: the text is empty',
      'skipLabel: the text is empty',
    ]);
  });

  it('S-1 takes a document with no name for the right slot', () => {
    expect(docLayoutProblems({ title: 'A guide', leftLabel: 'Guides' })).toEqual([]);
  });
});
