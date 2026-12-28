import { describe, expect, it } from 'vitest';
import { headingLink, section, sectionProblems } from './Section.ts';

describe('Q-5, Q-6 the number and the heading link of a Section', () => {
  it('takes a number and the name of the link', () => {
    const props = { ...section.fixtures.default, number: '1.1', linkLabel: 'Link to Install' };
    expect(sectionProblems(props)).toEqual([]);
  });

  it('gives the props of the Link with the sign #, for each heading that has one', () => {
    expect(headingLink('install', 'Link to Install')).toEqual({
      href: '#install',
      label: '#',
      'aria-label': 'Link to Install',
      'data-part': 'heading-link',
    });
  });
});
