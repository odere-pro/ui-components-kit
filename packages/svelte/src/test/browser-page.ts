import { fileURLToPath } from 'node:url';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { chromium, type Page } from 'playwright';
import { build } from 'vite';
import { ownParts } from '../../own-parts.ts';

const bundle = async (entry: string): Promise<string> => {
  const result = await build({
    configFile: false,
    logLevel: 'error',
    plugins: [svelte({ configFile: false, compilerOptions: { runes: true, css: 'injected' } })],
    resolve: { alias: ownParts },
    build: { write: false, minify: false, lib: { entry, formats: ['iife'], name: 'testPage' } },
  });
  const [output] = Array.isArray(result) ? result : [result];
  if (output === undefined || !('output' in output)) throw new Error('The page did not build');
  return output.output[0].code;
};

export type TestPage = { page: Page; faults: string[]; close: () => Promise<void> };

export const openTestPage = async (name: string): Promise<TestPage> => {
  const entry = fileURLToPath(new URL(name, import.meta.url));
  const [code, browser] = await Promise.all([bundle(entry), chromium.launch()]);
  const page = await browser.newPage();
  const faults: string[] = [];
  page.setDefaultTimeout(4000);
  page.on('pageerror', ({ message }) => faults.push(message));
  await page.addScriptTag({ content: code });
  return { page, faults, close: () => browser.close() };
};
