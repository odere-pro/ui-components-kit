import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { LibraryName } from '../libraries.ts';
import { startServer } from '../server/server.ts';

const STORY = `<!doctype html><title>Story</title>
<style>
  body { margin: 0; block-size: 4000px }
  #box { block-size: 100px; overflow: auto }
  #box div { block-size: 900px }
</style>
<div id="box"><div>A list</div></div>
<p id="what"></p>
<button id="one">One</button><button id="two">Two</button>
<p id="log"></p>
<script type="module">
  document.getElementById('what').textContent = location.pathname + location.search;
  history.replaceState(null, '', '?viewMode=story');
  for (const name of ['focusin', 'focusout'])
    document.addEventListener(name, ({ target }) => {
      document.getElementById('log').append(name + ' ' + target.id + ', ');
    });
  let newPhase = 'playing';
  window.__STORYBOOK_ADDONS_CHANNEL__ = { last: () => [{ newPhase }] };
  if (document.getElementById('what').textContent.includes('field--error'))
    for (const id of ['one', 'two', 'one']) {
      document.getElementById(id).focus();
      await new Promise((done) => setTimeout(done, 60));
    }
  newPhase = 'completing';
</script>`;

const entry = (title: string, name: string, tags: string[] = []) => ({
  type: 'story',
  title,
  name,
  tags,
});

const STORIES = {
  'button--main': entry('Button', 'Main'),
  'button--quiet': entry('Button', 'Quiet'),
  'field--error': entry('Field', 'Error', ['play-fn']),
};

export const startSmall = async (built: readonly LibraryName[], extra: object = {}) => {
  const root = mkdtempSync(join(tmpdir(), 'compare-'));
  const sites = {
    astro: join(root, 'astro'),
    svelte: join(root, 'svelte'),
    react: join(root, 'react'),
  };
  for (const library of built) {
    mkdirSync(sites[library]);
    const entries = library === 'svelte' ? { ...STORIES, ...extra } : STORIES;
    writeFileSync(join(sites[library], 'index.json'), JSON.stringify({ v: 5, entries }));
    writeFileSync(join(sites[library], 'iframe.html'), STORY);
    writeFileSync(join(sites[library], 'index.html'), `The Storybook of ${library}`);
  }
  writeFileSync(join(root, 'outside.txt'), 'outside');
  const marks = join(root, 'own/marks.json');
  const server = await startServer({ port: 0, sites, marks });
  const { port } = server.httpServer?.address() as AddressInfo;
  return {
    port,
    origin: `http://localhost:${port}`,
    marks,
    stop: async () => {
      await server.close();
      rmSync(root, { recursive: true });
    },
  };
};
