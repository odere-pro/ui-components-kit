import { expect, it } from 'vitest';
import { hooksOf, scriptHooks, withoutHooks } from './script-hooks.ts';

const astro = `<form id="report" data-file="a.ts" data-tone="calm"><Menu id="menu" /></form>
<p id="note">a</p>
<script>
  const form = document.querySelector('#report');
  document.getElementById('menu')?.focus();
  console.log(form?.dataset.file);
</script>`;

it('a hook is a name that the script of the example reads and Svelte does not have', () => {
  expect(scriptHooks(astro, '<Menu id="menu" />')).toEqual(['id="report"', 'data-file']);
  expect(scriptHooks('<p id="note">a</p>', '<p>a</p>')).toEqual([]);
});

it('only the hook leaves the page of Astro', () => {
  const page = '<form data-tone="calm" id="report">\n  <p id="note">';
  expect(withoutHooks(['id="report"'], page)).toBe('<form data-tone="calm">\n  <p id="note">');
  expect(withoutHooks(['data-tone'], page)).toBe('<form id="report">\n  <p id="note">');
  expect(() => withoutHooks(['id="other"'], page)).toThrow(/does not have the hook/);
});

it('only the example of a component can have a hook', () => {
  expect(hooksOf('components/Card/Card.stories.ts', '/astro', '/svelte')).toEqual([]);
});
