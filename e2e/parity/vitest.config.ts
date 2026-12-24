import { getViteConfig } from 'astro/config';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vitest/config';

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
  test: { include: ['src/**/*.test.ts'], environment: 'node' },
});
