import { describe, expect, it } from 'vitest';
import {
  boolean,
  defineContract,
  fits,
  listOf,
  mapOf,
  number,
  oneOf,
  optional,
  shape,
  string,
} from './schema.ts';
import { fixtureName, missingFixtures } from './coverage.ts';

const props = {
  label: string(),
  size: optional(number()),
  on: optional(boolean()),
  tone: optional(oneOf(['a', 'b'], 'a')),
  rows: optional(listOf(shape({ id: string() }))),
  marks: optional(mapOf(oneOf(['x', 'y']))),
};

describe('C-2 schema', () => {
  it('passes a value that fits the props', () => {
    expect(fits(props, { label: 'L' })).toEqual([]);
    expect(
      fits(props, {
        label: 'L',
        size: 2,
        on: true,
        tone: 'b',
        rows: [{ id: 'r1' }],
        marks: { m: 'x' },
      }),
    ).toEqual([]);
    expect(fits(props, { label: 'L', rows: [], marks: {} })).toEqual([]);
  });

  it('names each prop that is missing, unknown or of the wrong type', () => {
    expect(fits(props, {})).toEqual(['props.label: missing']);
    expect(fits(props, { label: 'L', colour: 'red' })).toEqual(['props.colour: unknown prop']);
    expect(fits(props, { label: 1 })).toEqual(['props.label: expected string, got number']);
    expect(fits(props, { label: 'L', size: '2' })).toEqual([
      'props.size: expected number, got string',
    ]);
    expect(fits(props, { label: 'L', on: undefined })).toEqual([
      'props.on: expected boolean, got undefined',
    ]);
    expect(fits(props, { label: 'L', tone: 'c' })).toEqual([
      'props.tone: expected one of a, b, got c',
    ]);
  });

  it('names the path of a fault inside a list, a shape or a map', () => {
    expect(fits(props, { label: 'L', rows: [{ id: 'r1' }, { id: 2 }] })).toEqual([
      'props.rows[1].id: expected string, got number',
    ]);
    expect(fits(props, { label: 'L', rows: { id: 'r1' } })).toEqual([
      'props.rows: expected list, got shape',
    ]);
    expect(fits(props, { label: 'L', rows: [null] })).toEqual([
      'props.rows[0]: expected shape, got null',
    ]);
    expect(fits(props, { label: 'L', marks: { m: 'z' } })).toEqual([
      'props.marks.m: expected one of x, y, got z',
    ]);
    expect(fits(props, { label: 'L', marks: ['x'] })).toEqual([
      'props.marks: expected map, got list',
    ]);
    expect(fits(props, 'L')).toEqual(['props: expected shape, got string']);
  });

  it('asks for one fixture for each variant and each state', () => {
    const contract = defineContract({
      name: 'Sample',
      group: 'component',
      props: { tone: optional(oneOf(['a', 'b-c'], 'a')), on: optional(boolean()) },
      fixtures: { default: {} },
    });
    expect(missingFixtures(contract)).toEqual([
      'Sample.a: tone = a',
      'Sample.bC: tone = b-c',
      'Sample.on: on = true',
    ]);
    const full = defineContract({
      ...contract,
      props: contract.props,
      fixtures: { default: {}, a: {}, bC: { tone: 'b-c' }, on: { on: true } },
    });
    expect(missingFixtures(full)).toEqual([]);
    const invalid = defineContract({
      ...contract,
      props: contract.props,
      fixtures: { default: {}, a: { tone: 'b-c' }, bC: { tone: 'b-c' }, on: { on: false } },
    });
    expect(missingFixtures(invalid)).toEqual(['Sample.a: tone = a', 'Sample.on: on = true']);
    expect(fixtureName('waiting-for-input')).toBe('waitingForInput');
    expect(fixtureName('waiting for input')).toBe('waitingForInput');
  });
});
