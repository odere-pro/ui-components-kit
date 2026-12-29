import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { button } from '@odere-pro/ui-components-kit-core';
import Button from './Button.astro';
import * as stories from './Button.stories.ts';

const render = async (props: object | undefined, icon?: string) => {
  const container = await AstroContainer.create();
  const html = await container.renderToString(Button, {
    props: { ...props },
    slots: icon === undefined ? {} : { default: icon },
  });
  const tag = /<button[^>]*>/.exec(html)?.[0] ?? '';
  return { html, tag };
};

describe('W21-4 Button renders a native button from its props', () => {
  it('writes a button that submits no form, with the label as its name', async () => {
    const { html, tag } = await render(button.fixtures.default);
    expect(tag).toContain('type="button"');
    expect(tag).toContain('class="ui-button"');
    expect(tag).toContain('data-variant="plain"');
    expect(html).toMatch(/><span data-part="label">Save<\/span><\/button>/);
  });

  it('C-3 writes a submit button only from submit, with no other attribute', async () => {
    const { tag } = await render(button.fixtures.submit);
    expect(tag).toContain('type="submit"');
    expect(tag).not.toMatch(/data-submit|\ssubmit/);
    expect((await render({ label: 'Save', submit: false })).tag).toContain('type="button"');
    await expect(render({ label: 'Pin', submit: true, pressed: true })).rejects.toThrow(
      /submit: a submit Button is not a toggle/,
    );
  });

  it('C-3 writes both labels, and shows the state only while the app sends', async () => {
    const ready = await render(button.fixtures.readyToSend);
    expect(ready.html).toContain(
      '<span data-part="label"><span>Save the order</span><span data-part="sending">Saving the order</span></span>',
    );
    expect(ready.tag).not.toMatch(/data-sending|aria-disabled/);
    const { tag } = await render(button.fixtures.sending);
    expect(tag).toContain('aria-disabled="true"');
    expect(tag).toMatch(/\sdata-sending(=""|[\s>])/);
    expect(tag).not.toMatch(/\sdisabled/);
    expect((await render(button.fixtures.default)).html).not.toContain('data-part="sending"');
    await expect(render({ label: 'Save', sending: true })).rejects.toThrow(/needs a sendingLabel/);
  });

  it('BT-5 writes aria-describedby only from describedBy', async () => {
    expect((await render(button.fixtures.described)).tag).toContain('aria-describedby="change-1"');
    expect((await render(button.fixtures.default)).tag).not.toContain('aria-describedby');
  });

  it('BT-6 writes aria-current only from current, and hidden only from hidden', async () => {
    expect((await render(button.fixtures.current)).tag).toContain('aria-current="true"');
    expect((await render(button.fixtures.hidden)).tag).toMatch(/\shidden[\s>]/);
    const plain = (await render(button.fixtures.default)).tag;
    expect(plain).not.toContain('aria-current');
    expect(plain).not.toMatch(/\shidden[\s>]/);
    await expect(render({ label: 'Pin', current: true, pressed: true })).rejects.toThrow(/current/);
  });

  it('writes no aria-pressed when pressed has no value', async () => {
    const { tag } = await render(button.fixtures.default);
    expect(tag).not.toContain('aria-pressed');
  });

  it('writes aria-pressed="false" for a chip that is not pressed', async () => {
    const { tag } = await render(button.fixtures.chip);
    expect(tag).toContain('aria-pressed="false"');
    expect(tag).toContain('data-variant="chip"');
    expect(tag).toContain('data-value="north"');
  });

  it('writes aria-pressed="true" for a pressed chip and a pressed plain toggle', async () => {
    expect((await render(button.fixtures.pressed)).tag).toContain('aria-pressed="true"');
    expect((await render(button.fixtures.plainPressed)).tag).toContain('aria-pressed="true"');
  });

  it('Q-16 writes aria-expanded as the part gives it, and never with aria-pressed', async () => {
    for (const value of ['false', 'true']) {
      const { tag } = await render({ ...button.fixtures.default, 'aria-expanded': value });
      expect(tag).toContain(`aria-expanded="${value}"`);
      expect(tag).not.toContain('aria-pressed');
    }
    for (const [name, fixture] of Object.entries(button.fixtures)) {
      expect((await render(fixture)).tag, name).not.toContain('aria-expanded');
    }
  });

  it('writes data-seal only for the seal look', async () => {
    expect((await render(button.fixtures.seal)).tag).toMatch(/data-seal(="")?[\s>]/);
    expect((await render(button.fixtures.default)).tag).not.toContain('data-seal');
  });

  it('writes data-large only for the large control', async () => {
    expect((await render(button.fixtures.large)).tag).toMatch(/data-large(="")?[\s>]/);
    expect((await render(button.fixtures.default)).tag).not.toContain('data-large');
  });

  it('writes the native disabled attribute only when disabled', async () => {
    expect((await render(button.fixtures.disabled)).tag).toMatch(/\sdisabled[\s>=]/);
    expect((await render(button.fixtures.default)).tag).not.toMatch(/\sdisabled[\s>=]/);
  });

  it('writes no style attribute and no inline handler', async () => {
    for (const fixture of Object.values(button.fixtures)) {
      const { tag } = await render(fixture);
      expect(tag).not.toMatch(/\sstyle=|\son\w+=/);
    }
  });

  it('puts the icon of the slot before the label', async () => {
    const icon = '<svg aria-hidden="true" width="16" height="16"></svg>';
    const { html } = await render(button.fixtures.default, icon);
    expect(html).toMatch(
      /<svg aria-hidden="true"[^>]*><\/svg>\s*<span data-part="label">Save<\/span><\/button>/,
    );
  });

  it('shows the slot labelContent in place of the label text, after the icon', async () => {
    const icon = '<svg aria-hidden="true" width="16" height="16"></svg>';
    const content = '<code>src/report.ts</code> <span>4</span>';
    const container = await AstroContainer.create();
    const html = await container.renderToString(Button, {
      props: { label: 'src/report.ts 4' },
      slots: { default: icon, labelContent: content },
    });
    const inner = />(<svg[\s\S]*)<\/button>/.exec(html)?.[1];
    expect(inner).toBe(`${icon}${content}`);
  });

  it('hides the label of an icon alone from the eye only, after the icon', async () => {
    const icon = '<svg aria-hidden="true" width="16" height="16"></svg>';
    const { html, tag } = await render(button.fixtures.iconAlone, icon);
    expect(tag).toMatch(/data-icon-alone(="")?[\s>]/);
    expect(html).toContain(`${icon}<span class="ui-visually-hidden">Send</span></button>`);
    expect((await render(button.fixtures.default)).tag).not.toContain('data-icon-alone');
  });

  it('shows the label of an icon alone when the slot has no icon, so no Button is empty', async () => {
    const { html, tag } = await render(button.fixtures.iconAlone);
    expect(tag).not.toContain('data-icon-alone');
    expect(html).toMatch(/><span data-part="label">Send<\/span><\/button>/);
  });

  it('refuses the seal look on a chip and with a pressed value', async () => {
    await expect(render({ label: 'North', variant: 'chip', seal: true })).rejects.toThrow(
      /only a plain Button takes the seal look/,
    );
    await expect(render({ label: 'Save', seal: true, pressed: true })).rejects.toThrow(
      /never a toggle/,
    );
  });

  it('refuses an empty label', async () => {
    await expect(render({ label: '' })).rejects.toThrow(/label: the text is empty/);
  });
});

describe('W21-4 the stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture as its args', () => {
    const named = stories as unknown as Record<string, { args?: { slots?: unknown } }>;
    for (const [name, fixture] of Object.entries(button.fixtures)) {
      const story = named[name.charAt(0).toUpperCase() + name.slice(1)];
      const { slots, ...args } = story?.args ?? {};
      expect(args, name).toEqual(fixture);
      expect(slots !== undefined, name).toBe(name === 'iconAlone');
    }
  });
});
