import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  root: fileURLToPath(new URL('..', import.meta.url)),
  test: {
    name: 'measure',
    include: ['measure/**/*.test.ts'],
    environment: 'node',
    fileParallelism: false,
    maxConcurrency: 4,
    testTimeout: 180_000,
    hookTimeout: 180_000,
    chaiConfig: { truncateThreshold: 0 },
  },
});
