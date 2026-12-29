import { afterEach, describe, expect, it, vi } from 'vitest';
import { components, pageFoot, pageFootProblems, versionPieces } from '../index.ts';
import { checkFixtures, checkVocabulary } from '../../test/contract-checks.ts';

const { fixtures } = pageFoot;
const version = {
  text: 'Built from commit {version} of {date}',
  label: 'a1b2c3d',
  href: '#version',
  date: '2026-12-28',
};
const problemsWith = (change: Partial<typeof version>) =>
  pageFootProblems({ name: 'Orders guide', version: { ...version, ...change } });

afterEach(() => vi.unstubAllEnvs());

describe('PageFoot: the version and the date of a text', () => {
  it('has the 2 fixtures of its spec, and each has no problem', () => {
    expect(components).toContain(pageFoot);
    const rest = { name: 'Orders guide', topLabel: 'Back to top', topHref: '#top' };
    expect(fixtures).toEqual({
      default: { name: 'Orders guide', version, topLabel: 'Back to top', topHref: '#top' },
      noVersion: rest,
    });
    for (const fixture of Object.values(fixtures)) expect(pageFootProblems(fixture)).toEqual([]);
  });

  it('refuses an empty name', () => {
    expect(pageFootProblems({ name: ' ' })).toEqual(['name: the text is empty']);
  });

  it.each([
    ['{version}', 'Built on {date}'],
    ['{date}', 'Built from commit {version}'],
  ])('refuses a text with no %s', (place, text) => {
    expect(problemsWith({ text })).toEqual([`version.text: the text has no ${place}`]);
  });

  it.each(['2026-02-30', '2026-13-01', '2027-02-29', '2026-12', '28-12-2026', '2026-12-28T10:00Z'])(
    'refuses the date %s',
    (date) => {
      expect(problemsWith({ date })).toEqual([
        `version.date: ${date} is not a day in the form 2026-12-28`,
      ]);
    },
  );

  it.each(['Pacific/Kiritimati', 'Pacific/Honolulu'])('takes a true day in %s', (zone) => {
    vi.stubEnv('TZ', zone);
    for (const date of ['2026-12-28', '2028-02-29', '2026-01-01'])
      expect(problemsWith({ date })).toEqual([]);
  });

  it('refuses topLabel with no topHref', () => {
    expect(pageFootProblems({ name: 'Orders guide', topLabel: 'Back to top' })).toEqual([
      'topLabel: a Link to the top needs topHref',
    ]);
  });

  it('gives the pieces of the text in the order of the language', () => {
    expect(versionPieces(version.text)).toEqual([
      'Built from commit ',
      '{version}',
      ' of ',
      '{date}',
    ]);
    expect(versionPieces('{date}: {version}')).toEqual(['{date}', ': ', '{version}']);
  });

  checkFixtures([pageFoot]);
  checkVocabulary([pageFoot]);
});
