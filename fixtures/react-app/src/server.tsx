import { renderToReadableStream } from 'react-dom/server';
import { pageOf, view } from './site.tsx';

export { fileOf, paths, titleOf } from './site.tsx';

export const render = async (path: string, others?: Promise<void>): Promise<string> => {
  const faults: unknown[] = [];
  const stream = await renderToReadableStream(
    view({ ...(await pageOf(path)), others, visits: 1 }),
    { onError: (error) => void faults.push(error) },
  );
  await stream.allReady;
  const html = await new Response(stream).text();
  if (faults.length > 0) throw new Error(`${path}: the server render failed`, { cause: faults[0] });
  return html;
};
