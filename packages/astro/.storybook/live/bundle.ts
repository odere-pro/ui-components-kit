import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { getViteConfig } from 'astro/config';
import type { InlineConfig } from 'vite';
import { storyCode } from '@odere-pro/ui-components-kit-test-kit/code/plugin.ts';
import { browserOnly, smallManifest } from './plugins.ts';

type Vite = { build: (config: InlineConfig) => Promise<unknown> };

const root = fileURLToPath(new URL('../..', import.meta.url));
const ofAstro = createRequire(createRequire(import.meta.url).resolve('astro/config'));

export const bundleLive = async (outDir: string): Promise<void> => {
  const { build } = (await import(pathToFileURL(ofAstro.resolve('vite')).href)) as Vite;
  const config = await getViteConfig(
    {
      root,
      plugins: [storyCode({ library: 'astro' }), browserOnly, smallManifest],
      define: { 'process.env.NODE_ENV': '"production"', 'process.env': '{}' },
      ssr: {
        noExternal: true,
        target: 'webworker',
        resolve: { conditions: ['worker', 'module', 'browser', 'production'] },
      },
      build: {
        ssr: fileURLToPath(new URL('./entry.ts', import.meta.url)),
        outDir,
        emptyOutDir: true,
        minify: true,
        target: 'es2022',
        copyPublicDir: false,
        rollupOptions: {
          shimMissingExports: true,
          output: {
            codeSplitting: true,
            format: 'es',
            entryFileNames: 'entry.js',
            chunkFileNames: 'c/[name]-[hash].js',
            assetFileNames: '_astro/[name].[hash][extname]',
          },
        },
      },
    } as Parameters<typeof getViteConfig>[0],
    { root, configFile: false, logLevel: 'warn' },
  )({ mode: 'production', command: 'build' });
  await build({
    ...(config as InlineConfig),
    configFile: false,
    experimental: { renderBuiltUrl: (name) => `./${name}` },
  });
};
