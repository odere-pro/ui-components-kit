import { expect, test } from 'vitest';
import { chooseLibrary, readChoice, shownLibraries } from './choice.ts';

const built = ['astro', 'svelte'] as const;
const all = ['astro', 'svelte', 'react'] as const;
const first = {
  left: 'astro',
  right: 'svelte',
  mode: 'dark',
  theme: 'default',
  width: 'fill',
} as const;

test.each([null, '', '{', '4', 'null', '{"left":"vue","mode":"red","width":7}'])(
  'the saved text %j gives the first choice',
  (saved) => {
    expect(readChoice(saved, built)).toEqual(first);
  },
);

test('a saved choice comes back', () => {
  const saved = { left: 'svelte', right: 'astro', mode: 'light', theme: 'classic', width: '390' };
  expect(readChoice(JSON.stringify(saved), built)).toEqual(saved);
});

test('a saved library that is not built gives the place to one that is', () => {
  expect(readChoice('{"left":"react","right":"astro"}', built)).toMatchObject({
    left: 'astro',
    right: 'svelte',
  });
  expect(readChoice('{"left":"react","right":"astro"}', all)).toMatchObject({
    left: 'react',
    right: 'astro',
  });
});

test('the 2 sides never have the same library', () => {
  expect(readChoice('{"left":"svelte","right":"svelte"}', built)).toMatchObject({
    left: 'svelte',
    right: 'astro',
  });
  expect(chooseLibrary(first, 'left', 'svelte')).toMatchObject({ left: 'svelte', right: 'astro' });
  expect(chooseLibrary(first, 'right', 'astro')).toMatchObject({ left: 'svelte', right: 'astro' });
  expect(chooseLibrary(first, 'right', 'react')).toMatchObject({ left: 'astro', right: 'react' });
});

test('1 built library stands on both sides', () => {
  expect(readChoice(null, ['astro'])).toMatchObject({ left: 'astro', right: 'astro' });
});

test('a wide window shows each library in its fixed place', () => {
  const turned = { ...first, left: 'svelte', right: 'astro' } as const;
  expect(shownLibraries(turned, false)).toEqual(['svelte', 'astro']);
  expect(shownLibraries(turned, true)).toEqual(['astro', 'svelte', 'react']);
});
