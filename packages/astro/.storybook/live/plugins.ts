import { fileURLToPath } from 'node:url';

const VIRTUAL: Readonly<Record<string, string>> = {
  'virtual:storybook-astro/story-rules':
    'export default undefined; export const storybookAstroStoryRulesConfigFilePath = undefined;',
  'virtual:storybook-astro/mock-switches': 'export const switchedSpecifiers = [];',
  'virtual:storybook-astro/server-auth':
    "export const storybookAstroServerAuthToken = undefined; export const storybookAstroServerAuthHeader = 'authorization';",
};
const SERVER_ONLY =
  /astro\/dist\/assets\/(?:endpoint|services\/sharp)|assets\/endpoint\/dev|^(?:node:)?(?:path|url|fs|crypto|util|os|module|process|buffer|stream|async_hooks)(?:\/.*)?$/;
const PREFIX = '\0live:';
const EMPTY = `${PREFIX}empty`;
const PLACE = /([`'"])@@ASTRO_MANIFEST_REPLACE@@\1/;
const FOLDERS = {
  rootDir: 'file:///',
  srcDir: 'file:///src/',
  publicDir: 'file:///public/',
  outDir: 'file:///dist/',
  cacheDir: 'file:///cache/',
  buildClientDir: 'file:///dist/',
  buildServerDir: 'file:///dist/',
};
const MANIFEST = JSON.stringify({
  ...FOLDERS,
  assets: [],
  entryModules: {},
  componentMetadata: [],
  inlinedScripts: [],
  clientDirectives: [],
  routes: [],
  base: '/',
  trailingSlash: 'ignore',
  compressHTML: true,
  key: Buffer.alloc(32).toString('base64'),
});

export const browserOnly = {
  name: 'live-browser-only',
  enforce: 'pre' as const,
  resolveId: (id: string) =>
    id in VIRTUAL ? `${PREFIX}${id}` : SERVER_ONLY.test(id) ? EMPTY : undefined,
  load: (id: string) =>
    id === EMPTY
      ? 'export default {};'
      : id.startsWith(PREFIX)
        ? VIRTUAL[id.slice(PREFIX.length)]
        : undefined,
};

export const smallManifest = {
  name: 'live-manifest',
  renderChunk: (code: string) =>
    PLACE.test(code) ? { code: code.replace(PLACE, () => MANIFEST), map: null } : null,
};

export const liveRenderer = {
  name: 'live-renderer',
  enforce: 'pre' as const,
  resolveId: (id: string) =>
    id === 'virtual:storybook-astro-renderer'
      ? fileURLToPath(new URL('./renderer.ts', import.meta.url))
      : undefined,
};
