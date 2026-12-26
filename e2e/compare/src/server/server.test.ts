import { readFileSync } from 'node:fs';
import { request } from 'node:http';
import { afterAll, beforeAll, describe, expect, test } from 'vitest';
import type { Data } from '../story.ts';
import { startSmall } from '../test/small-sites.ts';

describe('the server of the comparison', () => {
  let small: Awaited<ReturnType<typeof startSmall>>;
  beforeAll(async () => {
    small = await startSmall(['astro', 'svelte'], {
      'button--new': { type: 'story', title: 'Button', name: 'New' },
      'button--docs': { type: 'docs', title: 'Button', name: 'Docs' },
    });
  });
  afterAll(() => small.stop());

  const statusOf = (path: string) =>
    new Promise((done, fail) => {
      request({ host: 'localhost', port: small.port, path }, (response) => {
        response.resume();
        done(response.statusCode);
      })
        .on('error', fail)
        .end();
    });
  const post = (body: unknown, origin = small.origin) =>
    fetch(`${small.origin}/marks`, {
      method: 'POST',
      headers: { origin },
      body: typeof body === 'string' ? body : JSON.stringify(body),
    });

  test('it names each built library, and each story with the libraries that have it', async () => {
    const { built, stories } = (await (await fetch(`${small.origin}/data`)).json()) as Data;
    expect(built).toEqual(['astro', 'svelte']);
    expect(stories.map(({ id, libraries }) => [id, libraries.join(' ')])).toEqual([
      ['button--main', 'astro svelte'],
      ['button--quiet', 'astro svelte'],
      ['button--new', 'svelte'],
      ['field--error', 'astro svelte'],
    ]);
  });

  test('it gives the files of a Storybook, and none outside it', async () => {
    expect(await (await fetch(`${small.origin}/svelte/`)).text()).toBe('The Storybook of svelte');
    expect(await statusOf('/astro/iframe.html?id=button--main')).toBe(200);
    expect(await statusOf('/react/iframe.html')).toBe(404);
    expect(await statusOf('/astro/..%2foutside.txt')).toBe(404);
    expect(await statusOf('/astro/%2e%2e%2foutside.txt')).toBe(404);
  });

  test('it keeps a mark for the libraries that it compares, and takes it away', async () => {
    const mark = { id: 'button--main', libraries: ['svelte', 'astro'] };
    const other = { id: 'field--error', libraries: ['astro', 'svelte'], mark: 'good' };
    await Promise.all([post({ ...mark, mark: 'fault', note: ' Too big ' }), post(other)]);
    expect(JSON.parse(readFileSync(small.marks, 'utf8'))).toEqual({
      'button--main': { 'astro svelte': { mark: 'fault', note: 'Too big' } },
      'field--error': { 'astro svelte': { mark: 'good' } },
    });
    expect(await (await post(mark)).json()).toEqual({
      'field--error': { 'astro svelte': { mark: 'good' } },
    });
  });

  test('it refuses a mark of another page and a mark with a problem', async () => {
    const good = { id: 'button--main', libraries: ['astro'], mark: 'good' };
    expect((await post(good, 'http://localhost:1')).status).toBe(403);
    expect((await post(good, 'null')).status).toBe(403);
    expect((await fetch(`${small.origin}/marks`)).status).toBe(403);
    for (const body of ['{', 'null', { ...good, id: '../x' }, { ...good, libraries: ['vue'] }])
      expect((await post(body)).status).toBe(400);
  });
});
