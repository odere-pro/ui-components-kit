import { fileURLToPath } from 'node:url';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import type { Component } from 'svelte';
import { createServer } from 'vite';

type Renderer = { render: (component: Component) => { body: string; head: string } };

const root = fileURLToPath(new URL('..', import.meta.url));

export const startExamples = async () => {
  const server = await createServer({
    root,
    configFile: false,
    logLevel: 'error',
    appType: 'custom',
    plugins: [svelte({ configFile: false, compilerOptions: { runes: true } })],
    resolve: {
      alias: [
        {
          find: /^@odere-pro\/ui-components-kit-svelte\/(\w+)\.svelte$/,
          replacement: `${root}src/components/$1/$1.svelte`,
        },
      ],
    },
    server: { middlewareMode: true, hmr: false, ws: false, watch: null },
    optimizeDeps: { noDiscovery: true, include: [] },
  });
  const { render } = (await server.ssrLoadModule('svelte/server')) as Renderer;
  return {
    pageOf: async (file: string): Promise<readonly [file: string, html: string]> => {
      try {
        const page = (await server.ssrLoadModule(`${root}${file}`)) as { default: Component };
        return [file, render(page.default).body];
      } catch (error) {
        return [file, `stopped: ${String(error)}`];
      }
    },
    stop: () => server.close(),
  };
};
