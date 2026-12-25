import { isEdited } from './edited.ts';
import { onNextDraw } from './next-draw.ts';
import {
  extrasOf,
  markupOf,
  savedPathOf,
  SCRIPTS,
  scriptsOf,
  sourceOf,
  type LiveModule,
  type Scripts,
  type StoryRequest,
} from './story.ts';

type Drawn = { id: string; html: string };
type Live = { renderStory: LiveModule['renderStory']; scripts: Scripts };

const here = (path: string): string => new URL(path, document.baseURI).href;
const saved = new Map<string, Promise<string>>();
let live: Promise<Live> | undefined;

const read = async (path: string): Promise<Response> => {
  const response = await fetch(here(path));
  if (!response.ok) throw new Error(`The Storybook has no ${path}. Build it again.`);
  return response;
};

const loadLive = async (): Promise<Live> => {
  const [{ renderStory }, scripts] = await Promise.all([
    import(/* @vite-ignore */ here('astro-live/entry.js')) as Promise<LiveModule>,
    read(SCRIPTS).then((response) => response.json() as Promise<Scripts>),
  ]);
  return { renderStory, scripts };
};

const bindAgain = (): void => {
  document.dispatchEvent(new Event('astro:before-swap'));
  document.dispatchEvent(new Event('astro:page-load'));
};

const newScripts = (html: string, before: string, scripts: Scripts): string[] =>
  scriptsOf(html).flatMap((tag) => {
    const built = scripts[sourceOf(tag) ?? tag];
    return built === undefined || before.includes(built) ? [] : [built];
  });

export const isStaticMode = false;
export const init = (): void => undefined;
export const applyStyles = (): void => undefined;

export const render = async (request: StoryRequest & { story: { id: string } }): Promise<Drawn> => {
  const { id: story } = request.story;
  const known = saved.get(story) ?? read(savedPathOf(story)).then((response) => response.text());
  saved.set(story, known);
  const first = await known;
  const id = crypto.randomUUID();
  if (!isEdited(story)) return { id, html: first };
  live ??= loadLive();
  const { renderStory, scripts } = await live;
  const html = await renderStory(request);
  onNextDraw(document, bindAgain);
  const extras = [...extrasOf(first), ...newScripts(html, first, scripts)];
  return { id, html: extras.join('') + markupOf(html) };
};
