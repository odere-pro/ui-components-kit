import type { IncomingMessage, ServerResponse } from 'node:http';
import { fileURLToPath } from 'node:url';
import { createServer, type Plugin, type ViteDevServer } from 'vite';
import { marksIn, readMark } from './marks.ts';
import { readSiteFile, readStories, type Sites } from './sites.ts';

type Options = { port: number; sites: Sites; marks: string };

const send = (response: ServerResponse, status: number, body: unknown): void => {
  response.writeHead(status, { 'content-type': 'application/json' });
  response.end(JSON.stringify(body));
};

const textOf = async (request: IncomingMessage): Promise<string> => {
  const parts: Buffer[] = [];
  for await (const part of request) parts.push(part as Buffer);
  return Buffer.concat(parts).toString('utf8');
};

const isFromThisPage = ({ method, headers: { origin = '', host } }: IncomingMessage): boolean =>
  method === 'POST' && host !== undefined && URL.parse(origin)?.host === host;

const answers = ({ sites, marks: file }: Options): Plugin => {
  const marks = marksIn(file);

  const answer = async (request: IncomingMessage, response: ServerResponse): Promise<boolean> => {
    const path = (request.url ?? '/').split('?')[0] ?? '/';
    if (path === '/data') {
      send(response, 200, { ...(await readStories(sites)), marks: await marks.read() });
      return true;
    }
    if (path === '/marks') {
      const isOwn = isFromThisPage(request);
      const mark = isOwn ? readMark(await textOf(request)) : undefined;
      if (mark) send(response, 200, await marks.save(mark));
      else send(response, isOwn ? 400 : 403, {});
      return true;
    }
    if (!Object.keys(sites).some((library) => path.startsWith(`/${library}/`))) return false;
    const found = await readSiteFile(sites, decodeURIComponent(path));
    response.writeHead(found ? 200 : 404, { 'content-type': found?.type ?? 'text/plain' });
    response.end(found?.body);
    return true;
  };

  return {
    name: 'compare-answers',
    configureServer: ({ middlewares }) => {
      middlewares.use((request, response, next) => {
        answer(request, response).then((isDone) => {
          if (!isDone) next();
        }, next);
      });
    },
  };
};

export const startServer = async (options: Options): Promise<ViteDevServer> => {
  const server = await createServer({
    configFile: false,
    root: fileURLToPath(new URL('../..', import.meta.url)),
    appType: 'mpa',
    logLevel: 'warn',
    server: { host: 'localhost', port: options.port, strictPort: options.port !== 0 },
    plugins: [answers(options)],
  });
  return server.listen();
};
