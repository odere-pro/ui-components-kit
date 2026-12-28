import { StrictMode, type ComponentType } from 'react';
import { hydrateRoot } from 'react-dom/client';
import StoryHost from './StoryHost.tsx';

type Args = Record<string, unknown>;
type StoryModule = { default: { component: ComponentType<never>; args?: Args } } & Record<
  string,
  { args?: Args }
>;

const files = import.meta.glob<StoryModule>(
  '../{components,compositions,screens}/**/*.stories.ts',
  { eager: true },
);

export const stories = Object.entries(files).flatMap(([file, { default: meta, ...named }]) =>
  Object.entries(named).map(([name, story]) => ({
    id: `${file.replace(/^.*\/|\.stories\.ts$/g, '')} ${name}`,
    page: (
      <StrictMode>
        <StoryHost component={meta.component} args={{ ...meta.args, ...story.args }} />
      </StrictMode>
    ),
  })),
);

const isCommandButton = (before: Node, now: Node | undefined): boolean =>
  before instanceof HTMLElement &&
  before.matches('code[data-ui-inline-command]') &&
  now instanceof HTMLElement &&
  now.matches('button[data-ui-inline-command]');

export const hydrate = async (id: string, html: string): Promise<string[]> => {
  const story = stories.find((one) => one.id === id);
  if (story === undefined) throw new Error(`${id}: no story`);
  const place = document.createElement('div');
  document.body.replaceChildren(place);
  place.innerHTML = html;
  document.head.replaceChildren(...place.querySelectorAll(':scope > link[rel="preload"]'));
  const before = [...place.childNodes];
  const faults: string[] = [];
  const root = hydrateRoot(place, story.page, {
    onRecoverableError: (error) => faults.push(`recovered: ${String(error)}`),
    onUncaughtError: (error) => faults.push(`uncaught: ${String(error)}`),
  });
  await new Promise((done) => setTimeout(done, 5));
  const isKept = before.every((node, i) => {
    const now = place.childNodes[i];
    return node === now || isCommandButton(node, now);
  });
  if (!isKept) faults.push('React drew the page again');
  root.unmount();
  if (place.childNodes.length > 0) faults.push('a node stays after the component leaves');
  return faults;
};
