import { describe, expect, it } from 'vitest';
import type { Plugin, ViteDevServer } from 'vite';
import { renderServerReady } from './renderServerReady.ts';

type Request = { id: string; component: string; args: object; slots: object };
type Listener = (data: Request) => Promise<void>;
type Hook = (server: ViteDevServer) => Promise<void> | void;

const REQUEST = 'astro:render:request';
const RESPONSE = 'astro:render:response';
const component = '/repo/src/test/RenderServerWarmUp.astro';

type Channel = {
  on: (event: string, listener: Listener) => void;
  send: (...message: unknown[]) => void;
};

const fakeServer = () => {
  const toBrowser: unknown[][] = [];
  const events: string[] = [];
  const ws: Channel = {
    on: (event) => {
      events.push(event);
    },
    send: (...message) => {
      toBrowser.push(message);
    },
  };
  return { server: { ws } as unknown as ViteDevServer, ws, toBrowser, events, original: ws.send };
};

const hookOf = (plugin: Plugin) => plugin.configureServer as Hook;

const start = async (html: string | undefined, gate: Promise<void> = Promise.resolve()) => {
  const fake = fakeServer();
  const state = { ready: false };
  const requests: Request[] = [];
  const [listen, wait] = renderServerReady([{ component }]);
  await hookOf(listen)(fake.server);
  fake.ws.on(REQUEST, async (data) => {
    requests.push(data);
    fake.ws.send('vite:ping', {});
    await gate;
    if (html !== undefined) fake.ws.send(RESPONSE, { id: data.id, html });
  });
  const ready = Promise.resolve(hookOf(wait)(fake.server)).then(() => {
    state.ready = true;
  });
  return { ...fake, requests, ready, state };
};

describe('RS-1 the story server is ready only after a warm-up render of the components', () => {
  it('is not ready while the warm-up render runs', async () => {
    let open: () => void = () => undefined;
    const gate = new Promise<void>((resolve) => {
      open = resolve;
    });
    const { ready, requests, state } = await start('<p></p>', gate);
    await new Promise((resolve) => setImmediate(resolve));
    expect(state.ready).toBe(false);
    expect(requests).toEqual([{ id: expect.any(String), component, args: {}, slots: {} }]);
    open();
    await ready;
    expect(state.ready).toBe(true);
  });

  it('keeps the warm-up response from the browser and passes each other message on', async () => {
    const { ready, ws, toBrowser, events, original } = await start('<p></p>');
    await ready;
    expect(events).toEqual([REQUEST]);
    expect(toBrowser).toEqual([['vite:ping', {}]]);
    expect(ws.send).toBe(original);
  });

  it('fails when the warm-up render fails', async () => {
    const { ready } = await start('<div><strong>Error rendering Astro component</strong></div>');
    await expect(ready).rejects.toThrow(`The warm-up render of ${component} failed`);
  });

  it('fails when the render server sends no response', async () => {
    const { ready } = await start(undefined);
    await expect(ready).rejects.toThrow(`No render response for ${component}`);
  });

  it('fails when no render listener is on the server', async () => {
    const fake = fakeServer();
    const [listen, wait] = renderServerReady([{ component }]);
    await hookOf(listen)(fake.server);
    await expect(Promise.resolve(hookOf(wait)(fake.server))).rejects.toThrow(
      'No Astro render listener on the test server',
    );
  });
});
