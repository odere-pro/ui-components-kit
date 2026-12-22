import { describe, expect, it } from 'vitest';
import { fits, link, linkProblems } from './index.ts';

describe('W21-9 Link: the new tab text of an external Link', () => {
  it('has the prop externalHint as an optional string', () => {
    expect(link.props.externalHint).toEqual({ type: 'string', optional: true });
  });

  it('gives the external fixture its new tab text, and the fixture fits the props', () => {
    expect(link.fixtures.external).toEqual({
      href: 'https://example.org/',
      label: 'Example site',
      external: true,
      externalHint: '(opens in a new tab)',
    });
    expect(fits(link.props, link.fixtures.external)).toEqual([]);
  });

  it('has no variant prop and no quiet fixture: the quiet variant goes (LK-7)', () => {
    expect(Object.keys(link.props)).toEqual([
      'href',
      'label',
      'current',
      'external',
      'externalHint',
    ]);
    expect(Object.keys(link.fixtures)).toEqual(['default', 'current', 'external', 'long']);
  });

  it('gives no problem for each fixture', () => {
    for (const fixture of Object.values(link.fixtures))
      expect(linkProblems(fixture ?? { href: '', label: '' })).toEqual([]);
  });

  it('refuses an external Link with no new tab text, an empty label and an empty href', () => {
    expect(linkProblems({ href: '/a', label: 'A', external: true })).toEqual([
      'externalHint: an external Link needs the new tab text',
    ]);
    expect(linkProblems({ href: ' ', label: '' })).toEqual([
      'href: the text is empty',
      'label: the text is empty',
    ]);
  });

  it('ignores externalHint when the Link is not external', () => {
    expect(linkProblems({ href: '/a', label: 'A', externalHint: '' })).toEqual([]);
  });
});
