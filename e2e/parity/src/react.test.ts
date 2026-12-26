import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { astroHtml, isFactory } from './astro-side.ts';
import { asReact, reactExceptions, waitingStories } from './react-exceptions.ts';
import { ownMarkup } from './react-guide-exceptions.ts';
import { reactHtml } from './react-side.ts';
import { outline } from './same-html.ts';
import { hooksOf, withoutHooks } from './script-hooks.ts';
import { astroSrc, drawnBy, reactSrc, readStories, storyFiles } from './story-pairs.ts';

const namesOf = (file: object): string[] => Object.keys(file).filter((name) => name !== 'default');

const manifest = JSON.parse(readFileSync(`${reactSrc}/../package.json`, 'utf8')) as {
  private?: boolean;
};
const astroFiles = storyFiles(astroSrc);
const reactFiles = storyFiles(reactSrc);
const waiting = waitingStories.map(({ story }) => story);

describe('the story files of React', () => {
  it('has each story file of Astro', () => {
    expect(reactFiles).toEqual(astroFiles.filter((path) => !waiting.includes(path)));
  });

  it('lists only a story that waits, with a reason', () => {
    expect(waiting.filter((path) => !astroFiles.includes(path))).toEqual([]);
    expect(waitingStories.filter(({ reason }) => reason.trim() === '')).toEqual([]);
    if (manifest.private !== true) expect(waiting).toEqual([]);
  });

  it('lists only an exception of a story file that is there, with a reason', () => {
    expect(reactExceptions.filter(({ reason }) => reason.trim() === '')).toEqual([]);
    expect(reactExceptions.filter(({ story }) => !reactFiles.includes(story))).toEqual([]);
  });
});

for (const path of reactFiles.filter((file) => astroFiles.includes(file))) {
  const astro = await readStories(`${astroSrc}/${path}`);
  const react = await readStories(`${reactSrc}/${path}`);
  const listed = reactExceptions.filter(({ story }) => story === path);
  const hooks = hooksOf(path, astroSrc, reactSrc, 'tsx');
  describe(`${path} is the same in Astro and React`, () => {
    it('has the same id, title and stories', () => {
      expect([react.default.id, react.default.title]).toEqual([
        astro.default.id,
        astro.default.title,
      ]);
      expect(namesOf(react)).toEqual(namesOf(astro));
    });

    if (listed.length > 0)
      it('needs each exception of its list', () => {
        const pages = namesOf(react).map((name) => {
          const { component, args } = drawnBy(react, name);
          return outline(reactHtml(component, args));
        });
        const isNeeded = ({ astro: before, react: after }: (typeof listed)[number]) =>
          pages.some((page) => page.includes(after) && !page.includes(before));
        expect(listed.filter((exception) => !isNeeded(exception))).toEqual([]);
      });

    it.each(namesOf(astro))('%s draws the same HTML, or is listed with its own', async (name) => {
      const first = drawnBy(astro, name);
      const second = drawnBy(react, name);
      if (!isFactory(first.component)) throw new Error(`${name} has no Astro component`);
      const html = outline(await astroHtml(first.component, first.args));
      expect(html).not.toBe('');
      const drawn = outline(reactHtml(second.component, second.args));
      const same = asReact(path, withoutHooks(hooks, html));
      if (ownMarkup.some(({ story }) => story === path)) expect(drawn).not.toBe(same);
      else expect(drawn).toBe(same);
    });
  });
}
