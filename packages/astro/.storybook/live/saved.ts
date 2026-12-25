import {
  markupOf,
  scriptsOf,
  sourceOf,
  type LiveModule,
  type Scripts,
  type StoryRequest,
} from './story.ts';

const WINDOW = 60;
const ID = /\sid="(ui-[^"]+)"/g;
const NAME = /\bui-[\w-]+/g;

const withCountedIds = (html: string): string => {
  const ids = [...html.matchAll(ID)].map(([, id]) => id);
  return html.replace(NAME, (name) => (ids.includes(name) ? `#${ids.indexOf(name)}` : name));
};

const differenceOf = (live: string, real: string): string => {
  let at = 0;
  while (live[at] === real[at]) at += 1;
  const part = (text: string) => text.slice(Math.max(0, at - WINDOW), at + WINDOW);
  return `the browser draws ...${part(live)}... and Astro draws ...${part(real)}...`;
};

const problemOf = (id: string, live: string, real: string): string | undefined => {
  const [drawn, wanted] = [live, real].map((html) => withCountedIds(markupOf(html))) as [
    string,
    string,
  ];
  if (drawn !== wanted) return `${id}: ${differenceOf(drawn, wanted)}`;
  const [mine, theirs] = [scriptsOf(live).length, scriptsOf(real).length];
  return mine === theirs ? undefined : `${id}: ${mine} scripts in the browser, ${theirs} in Astro`;
};

export const scriptsOfStories = async (
  real: Readonly<Record<string, string>>,
  requests: Readonly<Record<string, StoryRequest>>,
  renderStory: LiveModule['renderStory'],
): Promise<Scripts> => {
  const ids = Object.keys(real);
  if (ids.length === 0) throw new Error('The Storybook build saved no story');
  const scripts: Record<string, string> = {};
  const problems: string[] = [];
  for (const id of ids) {
    const [request, html = ''] = [requests[id], real[id]];
    if (request === undefined) {
      problems.push(`${id}: the build left no render request`);
      continue;
    }
    const live = await renderStory(request);
    const problem = problemOf(id, live, html);
    if (problem !== undefined) problems.push(problem);
    const tags = scriptsOf(html);
    scriptsOf(live).forEach((tag, index) => {
      scripts[sourceOf(tag) ?? tag] = tags[index] ?? '';
    });
  }
  if (problems.length > 0) throw new Error(problems.join('\n'));
  return scripts;
};
