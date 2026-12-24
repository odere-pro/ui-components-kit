import { describe, expect, it } from 'vitest';
import { givenProps, problemsOf } from './given.ts';
import { emptyText } from './problems.ts';
import {
  boolean,
  listOf,
  mapOf,
  mayBeEmpty,
  number,
  oneOf,
  optional,
  optionalText,
  shape,
  string,
} from './schema.ts';

const props = {
  label: string(),
  size: number(),
  help: optional(string()),
  most: optional(number()),
  on: optional(boolean()),
  tone: optional(oneOf(['a', 'b'])),
  marks: optional(mapOf(string())),
  alt: optionalText('a decorative picture'),
  rows: listOf(shape({ id: string(), icon: optional(string()) })),
};

const bare = { label: 'L', size: 0, rows: [{ id: 'r1' }] };

describe('givenProps drops each optional prop with an empty value', () => {
  it.each([undefined, null, '', ' ', Number.NaN, [], {}])('drops %s', (empty) => {
    const all = { help: empty, most: empty, on: empty, tone: empty, marks: empty };
    const rows = [{ id: 'r1', icon: empty }];
    expect(givenProps(props, { ...bare, ...all, rows })).toEqual(bare);
  });

  it('keeps 0, false, each real value and each attribute of the page', () => {
    const real = { ...bare, help: 'H', most: 0, on: false, marks: { a: '' }, class: '' };
    expect(givenProps(props, real)).toEqual(real);
  });

  it('keeps an empty text that has a meaning, and drops it with no value', () => {
    expect(givenProps(props, { ...bare, alt: '' })).toEqual({ ...bare, alt: '' });
    expect(givenProps(props, { ...bare, alt: null })).toEqual(bare);
  });

  it('keeps a required prop with an empty value, so the check can name it', () => {
    expect(givenProps(props, { ...bare, label: '' })).toEqual({ ...bare, label: '' });
  });
});

describe('problemsOf checks the props with a value', () => {
  const problems = problemsOf(props, (given) => [
    ...emptyText(given, ['label']),
    ...Object.keys(given),
  ]);

  it('names each required prop with no value, and does not run the check', () => {
    const missing = { rows: [{ id: null }] } as unknown as typeof bare;
    expect(problems(missing)).toEqual([
      'label: the text is empty',
      'size: undefined is not a finite number',
      'rows[0].id: the text is empty',
    ]);
    expect(problems({ ...bare, rows: null } as unknown as typeof bare)).toEqual([
      'rows: the value is missing',
    ]);
  });

  it('gives the check only the props with a value', () => {
    expect(problems({ ...bare, label: ' ', help: '' })).toEqual([
      'label: the text is empty',
      'label',
      'size',
      'rows',
    ]);
  });
});

describe('problemsOf refuses each required prop with an empty value', () => {
  const shapes = {
    label: string(),
    state: oneOf(['on', 'off']),
    kicker: mayBeEmpty(string(), 'no kicker'),
    lines: mayBeEmpty(listOf(string()), 'a change with no line'),
    hunks: listOf(shape({ id: string(), text: mayBeEmpty(string(), 'an empty line') })),
    call: optional(shape({ tool: string() })),
    keys: optional(mayBeEmpty(listOf(string()), 'no key')),
  };
  const full = {
    label: 'L',
    state: 'on',
    kicker: '',
    lines: [],
    hunks: [{ id: 'h1', text: '' }],
  } as const;
  const given = (props: object) => ({ ...full, ...props }) as unknown as typeof full;
  const problems = problemsOf(shapes);

  it('permits an empty value that the contract gives a meaning', () => {
    expect(problems(full)).toEqual([]);
  });

  it.each([
    [{ label: ' ' }, 'label: the text is empty'],
    [{ state: '' }, 'state: the value is missing'],
    [{ hunks: [] }, 'hunks: the list is empty'],
    [{ hunks: [{ id: '', text: '' }] }, 'hunks[0].id: the text is empty'],
    [{ lines: ['a', ''] }, 'lines[1]: the text is empty'],
    [{ call: { tool: '' } }, 'call.tool: the text is empty'],
  ])('refuses %j', (props, problem) => {
    expect(problems(given(props))).toEqual([problem]);
  });

  it('gives 1 problem for a prop that the check of the contract also names', () => {
    const own = problemsOf(shapes, () => ['hunks: the change has no hunk']);
    expect(own(given({ hunks: [] }))).toEqual(['hunks: the change has no hunk']);
    expect(own(given({ label: '' }))).toEqual([
      'label: the text is empty',
      'hunks: the change has no hunk',
    ]);
  });

  it('keeps an empty optional list that has a meaning', () => {
    expect(givenProps(shapes, given({ keys: [] }))).toEqual({ ...full, keys: [] });
  });
});
