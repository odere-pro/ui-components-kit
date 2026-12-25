import { availableParallelism } from 'node:os';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';
import { BaseSequencer, type TestSpecification } from 'vitest/node';

const FILES_AT_ONCE = Math.max(1, Math.floor(availableParallelism() / 2));

const FILES = {
  walk: { parts: 2, seconds: 200 },
  stories: { parts: 4, seconds: 65 },
  settings: { parts: 4, seconds: 50 },
  measures: { parts: 1, seconds: 40 },
  controls: { parts: 2, seconds: 30 },
};

const projects = Object.entries(FILES).flatMap(([file, { parts, seconds }]) =>
  Array.from({ length: parts }, (_, part) => ({
    file,
    name: `${file}-${part + 1}`,
    part,
    parts,
    seconds,
  })),
);

const placeOf = ({ project }: TestSpecification) =>
  projects.findIndex(({ name }) => name === project.name);

const longestFirst = (files: TestSpecification[]) =>
  [...files].sort((one, other) => placeOf(one) - placeOf(other));

class LongestFirst extends BaseSequencer {
  override async sort(files: TestSpecification[]) {
    return longestFirst(files);
  }

  override async shard(files: TestSpecification[]) {
    const { index, count } = this.ctx.config.shard ?? { index: 1, count: 1 };
    const loads = Array.from({ length: count }, () => 0);
    return longestFirst(files).filter((file) => {
      const lightest = loads.indexOf(Math.min(...loads));
      loads[lightest] = (loads[lightest] ?? 0) + (projects[placeOf(file)]?.seconds ?? 0);
      return lightest === index - 1;
    });
  }
}

export default defineConfig({
  root: fileURLToPath(new URL('..', import.meta.url)),
  test: {
    maxWorkers: FILES_AT_ONCE,
    sequence: { sequencer: LongestFirst },
    projects: projects.map(({ file, name, part, parts }) => ({
      test: {
        name,
        include: [`measure/${file}.test.ts`],
        environment: 'node' as const,
        provide: { part, parts },
        maxConcurrency: 4,
        testTimeout: 180_000,
        hookTimeout: 180_000,
        chaiConfig: { truncateThreshold: 0 },
      },
    })),
  },
});
