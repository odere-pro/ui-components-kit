import { globSync } from 'node:fs';
import type { Reporter } from 'vitest/node';
import { modes, type Mode } from '../.storybook/modes.ts';
import { modeOfShot, pathsNotIn } from './shots.ts';

type StoryTest = { meta: () => object };
type StoryModule = { children: { allTests: () => Iterable<StoryTest> } };

const shotPaths = (testModule: StoryModule): string[] =>
  [...testModule.children.allTests()].flatMap(
    (test) => (test.meta() as { shots?: string[] }).shots ?? [],
  );

export const baselineProblems = (
  baselineDir: string,
  testModules: readonly StoryModule[],
  ran: readonly Mode[] = modes,
): string[] => {
  const baselines = globSync('**/*.png', { cwd: baselineDir })
    .map((path) => path.replace(/\.png$/, ''))
    .filter((path) => ran.includes(modeOfShot(path)));
  const shots = testModules.flatMap(shotPaths);
  return [
    ...pathsNotIn(baselines, shots).map((path) => `baseline with no story: ${path}`),
    ...pathsNotIn(shots, baselines).map((path) => `story with no baseline: ${path}`),
  ];
};

export const baselineReporter = (baselineDir: string, ran: readonly Mode[] = modes): Reporter => ({
  onTestRunEnd(testModules) {
    const problems = baselineProblems(baselineDir, testModules, ran);
    if (problems.length === 0) return;
    console.error(`visual: ${problems.length} problem(s)\n${problems.join('\n')}`);
    process.exitCode = 1;
  },
});
