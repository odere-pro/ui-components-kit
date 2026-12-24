import { createReadStream, readFileSync, statSync } from 'node:fs';
import { createServer, type Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const TYPES: Record<string, string> = {
  '.css': 'text/css',
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
};

const site = fileURLToPath(new URL('../storybook-static', import.meta.url));

const isFile = (path: string) => statSync(path, { throwIfNoEntry: false })?.isFile() ?? false;

export const storyIds: readonly string[] = Object.keys(
  (JSON.parse(readFileSync(join(site, 'index.json'), 'utf8')) as { entries: object }).entries,
);

const PRERENDERED = 'astro-prerendered-stories.json';

const prerendered = JSON.parse(readFileSync(join(site, PRERENDERED), 'utf8')) as Record<
  string,
  string
>;

export const ALL_STORIES = 'all-stories';

const onlyStoryOf = (asker = ''): string | undefined => {
  const { searchParams } = new URL(asker, 'http://localhost');
  const id = searchParams.get('id') ?? '';
  return searchParams.has(ALL_STORIES) || !Object.hasOwn(prerendered, id) ? undefined : id;
};

export const serveSite = async (): Promise<{ origin: string; server: Server }> => {
  const server = createServer(({ url = '/', headers }, response) => {
    const path = join(site, normalize(decodeURIComponent(url.split('?')[0] ?? '/')));
    const only = path === join(site, PRERENDERED) ? onlyStoryOf(headers.referer) : undefined;
    if (only !== undefined) {
      response.writeHead(200, { 'content-type': 'application/json' });
      response.end(JSON.stringify({ [only]: prerendered[only] }));
      return;
    }
    if (!isFile(path)) {
      response.writeHead(404).end();
      return;
    }
    response.writeHead(200, { 'content-type': TYPES[extname(path)] ?? 'application/octet-stream' });
    createReadStream(path).pipe(response);
  });
  await new Promise<void>((done) => {
    server.listen(0, '127.0.0.1', done);
  });
  return { origin: `http://127.0.0.1:${(server.address() as AddressInfo).port}`, server };
};
