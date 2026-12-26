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

export const serveSite = async (): Promise<{ origin: string; server: Server }> => {
  const server = createServer(({ url = '/' }, response) => {
    const path = join(site, normalize(decodeURIComponent(url.split('?')[0] ?? '/')));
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
