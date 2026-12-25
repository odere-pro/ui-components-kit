import { expect, it } from 'vitest';
import { field, button } from '@odere-pro/ui-components-kit-core';
import Button from '../components/Button/Button.svelte';
import Field from '../components/Field/Field.svelte';
import { idOf } from './render.ts';
import { renderHtml, renderOnOnePage } from './render-html.ts';

it('writes the quotes and the end signs of a text as entities', async () => {
  const html = await renderHtml(Button, {
    props: { ...button.fixtures.default, label: 'a "b" > c' },
  });
  expect(html).toContain('<span data-part="label">a &quot;b&quot; &gt; c</span>');
});

it('renders 2 parts on 1 page, so each has its own ids', async () => {
  const props = field.fixtures.default;
  const [first = '', second = ''] = await renderOnOnePage(Field, [{ props }, { props }]);
  expect(first).toContain('class="ui-field"');
  expect(idOf(first, 'control')).toBeDefined();
  expect(idOf(second, 'control')).not.toBe(idOf(first, 'control'));
});
