import { describe, expect, it } from 'vitest';
import { astroHtml, isFactory } from './astro-side.ts';
import { withExceptions } from './exceptions.ts';
import { outline } from './same-html.ts';
import { hooksOf, withoutHooks } from './script-hooks.ts';
import { astroSrc, drawnBy, readStories, storyFiles, svelteSrc } from './story-pairs.ts';
import { svelteHtml } from './svelte-side.ts';

const namesOf = (file: object): string[] => Object.keys(file).filter((name) => name !== 'default');

it('the 2 libraries have the same story files', () => {
  expect(storyFiles(svelteSrc)).toEqual(storyFiles(astroSrc));
});

for (const path of storyFiles(astroSrc)) {
  const astro = await readStories(`${astroSrc}/${path}`);
  const svelte = await readStories(`${svelteSrc}/${path}`);
  const hooks = hooksOf(path, astroSrc, svelteSrc);
  describe(`${path} is the same in the 2 libraries`, () => {
    it('has the same id, title and stories', () => {
      expect([svelte.default.id, svelte.default.title]).toEqual([
        astro.default.id,
        astro.default.title,
      ]);
      expect(namesOf(svelte)).toEqual(namesOf(astro));
    });

    it.each(namesOf(astro))('%s draws the same HTML', async (name) => {
      const first = drawnBy(astro, name);
      const second = drawnBy(svelte, name);
      if (!isFactory(first.component)) throw new Error(`${name} has no Astro component`);
      const html = outline(await astroHtml(first.component, first.args));
      expect(html).not.toBe('');
      const allowed = withExceptions(path, withoutHooks(hooks, html));
      expect(outline(svelteHtml(second.component, second.args))).toBe(allowed);
    });
  });
}
