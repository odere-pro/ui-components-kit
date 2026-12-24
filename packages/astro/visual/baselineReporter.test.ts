import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { baselineProblems, baselineReporter } from './baselineReporter.ts';

let dir: string;
const moduleOf = (...shots: (string[] | undefined)[]) => ({
  children: { allTests: () => shots.map((paths) => ({ meta: () => ({ shots: paths }) })) },
});

beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), 'baselines-'));
  mkdirSync(join(dir, 'dark'));
  writeFileSync(join(dir, 'dark/a__default.png'), '');
});

afterEach(() => {
  rmSync(dir, { recursive: true, force: true });
  vi.restoreAllMocks();
});

it('VR-3 accepts a baseline for each image of each story', () => {
  expect(baselineProblems(dir, [moduleOf(['dark/a__default'], undefined)])).toEqual([]);
});

it('VR-3 names a baseline with no story and a story with no baseline', () => {
  expect(baselineProblems(dir, [moduleOf(['dark/b__default'])])).toEqual([
    'baseline with no story: dark/a__default',
    'story with no baseline: dark/b__default',
  ]);
  expect(baselineProblems(dir, [])).toEqual(['baseline with no story: dark/a__default']);
});

it('VR-12 looks only for the baselines of the mode that ran', () => {
  mkdirSync(join(dir, 'classic-light'));
  writeFileSync(join(dir, 'classic-light/a__default.png'), '');
  expect(baselineProblems(dir, [], ['light'])).toEqual([
    'baseline with no story: classic-light/a__default',
  ]);
  expect(baselineProblems(dir, [], ['dark'])).toEqual(['baseline with no story: dark/a__default']);
  expect(baselineProblems(dir, [])).toHaveLength(2);
});

it('VR-3 fails the run on a problem', () => {
  const before = process.exitCode;
  const error = vi.spyOn(console, 'error').mockReturnValue();
  void baselineReporter(dir).onTestRunEnd?.([], [], 'passed');
  const after = process.exitCode;
  process.exitCode = before;
  expect(after).toBe(1);
  expect(error).toHaveBeenCalledOnce();
});
