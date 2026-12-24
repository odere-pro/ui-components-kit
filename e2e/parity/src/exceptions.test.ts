import { describe, expect, it } from 'vitest';
import { type Exception, exceptions, withExceptions } from './exceptions.ts';
import { outline } from './same-html.ts';
import { astroSrc, storyFiles } from './story-pairs.ts';

const story = 'guide/Install.stories.ts';
const entry: Exception = {
  story,
  astro: 'an Astro app',
  svelte: 'a SvelteKit app',
  reason: 'The sentence names the framework.',
};
const page = (text: string, name = 'note'): string =>
  outline(`<p class="${name}">Open <b>${text}</b> now</p>`);

describe('the listed exceptions of the outside check', () => {
  it('replaces only the text of the entry', () => {
    const allowed = withExceptions(story, page('an Astro app'), [entry]);
    expect(allowed).toBe(page('a SvelteKit app'));
    expect(allowed).not.toBe(page('a SvelteKit app', 'other'));
    expect(allowed).not.toBe(page('an Astro app'));
  });

  it('fails when the story does not have the text', () => {
    expect(() => withExceptions(story, page('a page'), [entry])).toThrow(/does not have the text/);
  });

  it('fails when the 2 texts of an entry are the same', () => {
    const same = { ...entry, svelte: entry.astro };
    expect(() => withExceptions(story, page('an Astro app'), [same])).toThrow(/needs no exception/);
  });

  it('leaves each other story as it is', () => {
    const html = page('an Astro app');
    expect(withExceptions('guide/Other.stories.ts', html, [entry])).toBe(html);
  });

  it('names a story file that exists, and a reason, in each entry', () => {
    const files = storyFiles(astroSrc);
    expect(exceptions.filter((listed) => !files.includes(listed.story))).toEqual([]);
    expect(exceptions.filter((listed) => listed.reason.trim() === '')).toEqual([]);
  });
});
