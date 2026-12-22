import { randomUUID } from 'node:crypto';
import type { Plugin, ViteDevServer } from 'vite';

export type WarmRender = {
  component: string;
  args?: Record<string, unknown>;
  slots?: Record<string, unknown>;
};

type RenderRequest = Required<WarmRender> & { id: string };
type RenderResponse = { id: string; html: string };
type RenderListener = (data: RenderRequest, client?: unknown) => unknown;
type Channel = {
  on: (event: string, listener: RenderListener) => unknown;
  send: (...message: unknown[]) => unknown;
};

const REQUEST = 'astro:render:request';
const RESPONSE = 'astro:render:response';
const RENDER_ERROR = 'Error rendering Astro component';

const channelOf = (server: ViteDevServer) => server.ws as unknown as Channel;

const isOwnResponse = (message: unknown[], ids: Set<string>): message is [string, RenderResponse] =>
  message[0] === RESPONSE && ids.has((message[1] as RenderResponse).id);

const warmUp = async (channel: Channel, listener: RenderListener, renders: WarmRender[]) => {
  const ids = new Set<string>();
  const html = new Map<string, string>();
  const send = channel.send;
  channel.send = (...message: unknown[]) => {
    if (isOwnResponse(message, ids)) {
      html.set(message[1].id, message[1].html);
      return;
    }
    return send.apply(channel, message);
  };
  try {
    for (const render of renders) {
      const id = randomUUID();
      ids.add(id);
      await listener({ args: {}, slots: {}, ...render, id });
      const result = html.get(id);
      if (result === undefined) throw new Error(`No render response for ${render.component}`);
      if (result.includes(RENDER_ERROR))
        throw new Error(`The warm-up render of ${render.component} failed`);
    }
  } finally {
    channel.send = send;
  }
};

export const renderServerReady = (renders: WarmRender[]): [Plugin, Plugin] => {
  const listeners = new WeakMap<ViteDevServer, RenderListener>();
  return [
    {
      name: 'render-server-ready:listen',
      enforce: 'pre',
      configureServer(server) {
        const channel = channelOf(server);
        const on = channel.on;
        channel.on = (event, listener) => {
          if (event === REQUEST) listeners.set(server, listener);
          return on.call(channel, event, listener);
        };
      },
    },
    {
      name: 'render-server-ready:wait',
      async configureServer(server) {
        const listener = listeners.get(server);
        if (listener === undefined) throw new Error('No Astro render listener on the test server');
        await warmUp(channelOf(server), listener, renders);
      },
    },
  ];
};
