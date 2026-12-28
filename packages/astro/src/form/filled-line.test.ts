import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { components, type Contract } from '@odere-pro/ui-components-kit-core';
import { sparkle16 } from '@odere-pro/ui-components-kit-icons';
import { describe, expect, it } from 'vitest';

type Part = Parameters<AstroContainer['renderToString']>[0];

const files = import.meta.glob<{ default: Part }>('../components/*/*.astro', { eager: true });
const parts = (components as readonly Contract[]).filter(({ props }) => 'filledLabel' in props);

const render = async ({ name, fixtures }: Contract, given: object = {}): Promise<string> => {
  const part = files[`../components/${name}/${name}.astro`]?.default;
  if (part === undefined) throw new Error(`No component for ${name}`);
  const container = await AstroContainer.create();
  return container.renderToString(part, { props: { ...fixtures.filled, ...given } });
};

const lineOf = (html: string) =>
  /<p data-part="filled" id="([^"]+)"([^>]*)>\s*(<svg[\s\S]*?<\/svg>)\s*<span>([^<]*)<\/span>/.exec(
    html,
  );
const describedBy = (html: string) =>
  [...html.matchAll(/aria-describedby="([^"]*)"/g)].map(([, ids = '']) => ids.split(' '));

describe('K-4 a form part tells who filled it', () => {
  it('covers the 8 parts with a text under the control', () => {
    expect(parts.map(({ name }) => name).sort()).toEqual([
      'Autocomplete',
      'CheckboxGroup',
      'Field',
      'MultiSelect',
      'OptionGroup',
      'Select',
      'Slider',
      'TextArea',
    ]);
  });

  it.each(parts)('$name: shows the line above the help text, and reads it', async (part) => {
    const html = await render(part, { help: 'The help text' });
    const [, id = 'none', hidden, icon, text] = lineOf(html) ?? [];
    expect([hidden, icon, text]).toEqual(['', sparkle16, part.fixtures.filled?.filledLabel]);
    const help = /<p data-part="help" id="([^"]+)"/.exec(html)?.[1];
    expect(html.indexOf('data-part="filled"')).toBeLessThan(html.indexOf('data-part="help"'));
    expect(describedBy(html).length).toBeGreaterThan(0);
    for (const ids of describedBy(html)) expect(ids).toEqual([id, help]);
  });

  it.each(parts)('$name: keeps a hidden place for an empty line', async (part) => {
    const html = await render(part, { filledLabel: '', help: 'The help text' });
    const [, id = 'none', hidden, , text] = lineOf(html) ?? [];
    expect(hidden).toMatch(/^\s+hidden/);
    expect(text).toBe('');
    for (const ids of describedBy(html)) expect(ids).not.toContain(id);
  });

  it.each(parts)('$name: writes nothing without the prop', async (part) => {
    expect(await render(part, { filledLabel: undefined })).not.toContain('data-part="filled"');
  });
});
