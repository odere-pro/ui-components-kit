import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { pages } from './questions.ts';

const folder = fileURLToPath(new URL('..', import.meta.url));

const storyIds = readdirSync(folder, { recursive: true, encoding: 'utf8' })
  .filter((file) => file.endsWith('.stories.ts'))
  .flatMap((file) => {
    const title = /title: '(Guide\/\d\d [^/']+)'/.exec(readFileSync(`${folder}/${file}`, 'utf8'));
    return title?.[1] === undefined
      ? []
      : [`${title[1].toLowerCase().replaceAll(/[^a-z\d]+/g, '-')}--page`];
  });

describe('the map of the guide', () => {
  it('has a link to each page of the guide', () => {
    const links = pages.map(({ href }) => href.replace('./?path=/story/', ''));
    const others = storyIds.filter((id) => id !== 'guide-01-principles--page');
    expect(others.length).toBeGreaterThan(0);
    expect(links).toEqual(expect.arrayContaining(others));
  });
});
