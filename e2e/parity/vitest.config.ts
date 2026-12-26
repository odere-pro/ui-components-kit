import { getViteConfig } from 'astro/config';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vitest/config';
import { ownParts } from '../../packages/react/own-parts.ts';

const astro = await getViteConfig(
  {},
  { configFile: false, logLevel: 'error' },
)({
  mode: 'test',
  command: 'serve',
});

export default defineConfig({
  ...astro,
  plugins: [...(astro.plugins ?? []), svelte({ configFile: false })],
  resolve: { ...astro.resolve, alias: ownParts },
  test: { include: ['src/**/*.test.ts'], environment: 'node', testTimeout: 30_000 },
});
