import { relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium, type Page } from 'playwright';
import { build, type Plugin } from 'vite';
import { ownParts } from '../../own-parts.ts';

const root = fileURLToPath(new URL('../../', import.meta.url));
const outsideAsset = '?url&no-inline';

const serverAssetAddress: Plugin = {
  name: 'server-asset-address',
  enforce: 'pre',
  load(id) {
    if (!id.endsWith(outsideAsset)) return null;
    const file = relative(root, id.slice(0, -outsideAsset.length));
    return `export default ${JSON.stringify(`/${file}?no-inline`)};`;
  },
};

const bundle = async (entry: string): Promise<string> => {
  const result = await build({
    configFile: false,
    logLevel: 'error',
    plugins: [serverAssetAddress],
    resolve: { alias: ownParts },
    define: { 'process.env.NODE_ENV': JSON.stringify('development') },
    build: { write: false, minify: false, lib: { entry, formats: ['iife'], name: 'testPage' } },
  });
  const [output] = Array.isArray(result) ? result : [result];
  if (output === undefined || !('output' in output)) throw new Error('The page did not build');
  return output.output[0].code;
};

export const addButtonStyle = (page: Page) =>
  page.addStyleTag({
    path: fileURLToPath(
      import.meta.resolve('@odere-pro/ui-components-kit-css/components/button.css'),
    ),
  });

export type TestPage = { page: Page; faults: string[]; close: () => Promise<void> };

export const openTestPage = async (name: string): Promise<TestPage> => {
  const entry = fileURLToPath(new URL(name, import.meta.url));
  const [code, browser] = await Promise.all([bundle(entry), chromium.launch()]);
  const page = await browser.newPage();
  const faults: string[] = [];
  page.setDefaultTimeout(4000);
  page.on('pageerror', ({ message }) => faults.push(message));
  page.on('console', (line) => {
    if (line.type() === 'error') faults.push(line.text());
  });
  await page.addScriptTag({ content: code });
  return { page, faults, close: () => browser.close() };
};
