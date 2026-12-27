import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs';
import { createServer, type Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { extname, join, normalize } from 'node:path';

const TYPES: Record<string, string> = {
  '.css': 'text/css',
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
};

type Entry = { id: string; type: string; importPath: string; tags?: string[] };
type Stories = ReadonlyMap<string, string>;
export type Site = {
  origin: string;
  stories: Stories;
  onlyTests: ReadonlySet<string>;
  stop: () => void;
};

const isFile = (path: string) => statSync(path, { throwIfNoEntry: false })?.isFile() ?? false;

const storiesOf = (folder: string): Pick<Site, 'stories' | 'onlyTests'> => {
  const index = join(folder, 'index.json');
  if (!existsSync(index)) throw new Error(`${folder} has no Storybook. Build it first`);
  const { entries } = JSON.parse(readFileSync(index, 'utf8')) as { entries: Record<string, Entry> };
  const all = Object.values(entries).filter(({ type }) => type === 'story');
  return {
    stories: new Map(all.map(({ id, importPath }) => [id, importPath.replace('./src/', '')])),
    onlyTests: new Set(
      all.filter(({ tags }) => tags?.includes('dev') === false).map(({ id }) => id),
    ),
  };
};

export const serve = async (folder: string): Promise<Site> => {
  const found = storiesOf(folder);
  const server: Server = createServer(({ url = '/' }, response) => {
    const path = join(folder, normalize(decodeURIComponent(url.split('?')[0] ?? '/')));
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
  const { port } = server.address() as AddressInfo;
  return { origin: `http://127.0.0.1:${port}`, ...found, stop: () => void server.close() };
};
