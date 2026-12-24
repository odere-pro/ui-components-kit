import { describe, expect, it } from 'vitest';
import { groupProblems, iconGroups, libraryNames } from './icon-groups.ts';

const jobs = iconGroups.flatMap(({ icons }) => icons.map(({ job }) => job));

describe('the groups of the Icons page', () => {
  it('show each icon of the library 1 time', () => {
    expect(libraryNames.length).toBeGreaterThan(0);
    expect(groupProblems()).toEqual([]);
  });

  it('name an icon that no group shows, that the library does not have, or that shows 2 times', () => {
    expect(groupProblems(['add', 'star', 'add'], ['add', 'edit'])).toEqual([
      '"edit" is in no group',
      '"star" is not in the library',
      '"add" is in 2 groups',
    ]);
  });

  it('give each icon its own job, so 2 icons never mean the same', () => {
    expect(jobs.filter((job, index) => jobs.indexOf(job) !== index)).toEqual([]);
  });
});
