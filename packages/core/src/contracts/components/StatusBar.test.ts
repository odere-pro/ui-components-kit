import { describe, expect, it } from 'vitest';
import { components, statusBar, statusBarItems, statusBarProblems } from '../index.ts';
import { checkFixtures, checkVocabulary } from '../../test/contract-checks.ts';

const { fixtures } = statusBar;
const label = 'State of the app';
const text = { label: 'Nothing runs' };

describe('DS-1 StatusBar: 1 row that tells how the app is', () => {
  it('has the 3 props and the 5 fixtures of the spec', () => {
    expect(Object.keys(statusBar.props)).toEqual(['label', 'items', 'announce']);
    expect(Object.keys(fixtures)).toEqual(['default', 'fault', 'opened', 'working', 'long']);
    expect(fixtures.long?.items).toHaveLength(7);
    expect(components).toContain(statusBar);
  });

  it('has no problem for each fixture', () => {
    for (const fixture of Object.values(fixtures)) expect(statusBarProblems(fixture)).toEqual([]);
  });

  it('refuses an empty text and an empty list', () => {
    expect(statusBarProblems({ label: ' ', items: [text] })).toEqual(['label: the text is empty']);
    expect(statusBarProblems({ label, items: [{ label: '' }] })).toHaveLength(1);
    expect(statusBarProblems({ label, items: [] })).toHaveLength(1);
  });

  it('refuses a mix of the 3 forms, and 2 items with the same value', () => {
    const both = { ...text, href: '/server', value: 'server' };
    expect(statusBarProblems({ label, items: [both] })).toEqual([
      'items[0]: an item has a href or a value, not both',
    ]);
    expect(statusBarProblems({ label, items: [{ ...text, expanded: false }] })).toEqual([
      'items[0]: expanded needs a value',
    ]);
    const log = { label: 'Log', value: 'log' };
    expect(statusBarProblems({ label, items: [log, log, log] })).toEqual([
      'items: 2 items have the value "log"',
    ]);
  });

  it('gives each item its form, its mark and its side', () => {
    const items = statusBarItems([
      { ...text, tone: 'neutral' },
      { label: 'Server stopped', href: '/server', tone: 'fail' },
      { label: 'Log', value: 'log', expanded: false, end: true },
      { label: 'Version 2.4', end: true },
    ]);
    expect(items.map(({ tag }) => tag)).toEqual(['span', 'a', 'button', 'span']);
    expect(items.map(({ hasMark }) => hasMark)).toEqual([false, true, false, false]);
    expect(items.map(({ root }) => root['data-tone'])).toEqual([
      undefined,
      'fail',
      undefined,
      undefined,
    ]);
    expect(items.map(({ root }) => root['data-end'])).toEqual([
      undefined,
      undefined,
      '',
      undefined,
    ]);
    expect(items[2]?.attributes).toEqual({
      type: 'button',
      'data-value': 'log',
      'aria-expanded': 'false',
    });
  });

  checkFixtures([statusBar]);
  checkVocabulary([statusBar]);
});
