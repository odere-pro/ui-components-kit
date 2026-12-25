import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { multiSelect } from '@odere-pro/ui-components-kit-core';
import MultiSelect from './MultiSelect.astro';
import * as stories from './MultiSelect.stories.ts';
import { expectStories, idOf } from '../../test/render.ts';

const { fixtures } = multiSelect;

const render = async (props: object | undefined) => {
  const container = await AstroContainer.create();
  return container.renderToString(MultiSelect, { props: { ...props } });
};

const triggerOf = (html: string) => /<button[^>]*>/.exec(html)?.[0] ?? '';
const boxesOf = (html: string) => html.match(/<input[^>]*type="checkbox"[^>]*>/g) ?? [];

describe('K-4 MultiSelect renders a button with a summary and a panel of check boxes', () => {
  it('names the button with the label and the summary, and the panel with the label', async () => {
    const html = await render(fixtures.default);
    const [label, summary] = [idOf(html, 'label'), idOf(html, 'summary')];
    expect(triggerOf(html)).toContain(`aria-labelledby="${label} ${summary}"`);
    expect(html).toContain(`id="${summary}">2 stores</span>`);
    expect(html).toMatch(
      new RegExp(`data-part="panel"[^>]*role="group"[^>]*aria-labelledby="${label}"`),
    );
  });

  it('opens with no script: the browser ties the button to the panel', async () => {
    const html = await render(fixtures.default);
    expect(triggerOf(html)).toContain(`popovertarget="${idOf(html, 'panel')}"`);
    expect(triggerOf(html)).not.toMatch(/\shidden|aria-expanded/);
    expect(html).toContain('popover="auto"');
  });

  it('turns on the box of each value, and gives each box the name of the form', async () => {
    const boxes = boxesOf(await render(fixtures.default));
    expect(boxes.map((box) => /\schecked/.test(box))).toEqual([true, false, true, false]);
    for (const box of boxes) expect(box).toContain('name="store"');
  });

  it('marks the invalid button, and describes it with the message and the help text', async () => {
    const html = await render(fixtures.invalid);
    expect(/<div[^>]*role="group"[^>]*>/.exec(html)?.[0]).toContain(
      `aria-describedby="${idOf(html, 'message')} ${idOf(html, 'help')}"`,
    );
    expect(triggerOf(html)).toContain('data-invalid');
    expect(triggerOf(html)).toContain(
      `aria-describedby="${idOf(html, 'message')} ${idOf(html, 'help')}"`,
    );
    expect(html).toContain('data-ui-required="Choose 1 store or more."');
    expect(await render(fixtures.default)).not.toContain('data-ui-required');
  });

  it('turns off the button and each box, so the form sends no value', async () => {
    const html = await render(fixtures.disabled);
    for (const tag of [triggerOf(html), ...boxesOf(html)]) expect(tag).toMatch(/\sdisabled/);
  });

  it('writes no style attribute and no inline handler', async () => {
    for (const fixture of Object.values(fixtures))
      expect(await render(fixture)).not.toMatch(/\sstyle=|\son\w+=/);
  });

  it('refuses a value that is no option', async () => {
    await expect(render({ ...fixtures.default, values: ['moon'] })).rejects.toThrow(
      'MultiSelect: values: no option has the value "moon"',
    );
  });
});

expectStories(stories, fixtures);
