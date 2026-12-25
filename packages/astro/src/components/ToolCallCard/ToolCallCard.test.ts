import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { toolCallCard } from '@odere-pro/ui-components-kit-core';
import ToolCallCard from './ToolCallCard.astro';
import * as stories from './ToolCallCard.stories.ts';

const fixtures = toolCallCard.fixtures;

const unlabelled = () => {
  const props = { ...fixtures.default } as Record<string, unknown>;
  delete props.outputLabel;
  return props;
};

const render = async (props: object | undefined) => {
  const container = await AstroContainer.create();
  return container.renderToString(ToolCallCard, { props: { ...props } });
};

const blocks = (html: string) =>
  [...html.matchAll(/<div><dt>([^<]*)<\/dt><dd><pre>([^<]*)<\/pre><\/dd><\/div>/g)].map((m) => [
    m[1],
    m[2],
  ]);

describe('W24-4 ToolCallCard renders one tool call as a named group', () => {
  it('writes a div with role group and the tool as its name', async () => {
    const html = await render(fixtures.default);
    expect(html).toMatch(/^<div class="ui-tool-call-card" role="group" aria-label="Read file">/);
  });

  it('writes the wrench icon, the tool and the AgentState of the call in the head', async () => {
    const html = await render(fixtures.default);
    expect(html).toMatch(
      /<div><span><svg aria-hidden="true"[^>]*>[\s\S]*?<\/svg><span>Read file<\/span><\/span><span class="ui-agent-state" data-state="done">/,
    );
    expect(html).toContain('<span>Done</span>');
  });

  it('writes the input and the output as blocks of one dl, each text in a pre', async () => {
    expect(blocks(await render(fixtures.default))).toEqual([
      ['Input', 'src/example.ts'],
      ['Output', '42 lines'],
    ]);
  });

  it('writes no output block while the call works, or when the output is empty', async () => {
    expect(blocks(await render(fixtures.working))).toEqual([['Input', 'src/example.ts']]);
    expect(blocks(await render({ ...unlabelled(), output: '' }))).toEqual([
      ['Input', 'src/example.ts'],
    ]);
  });

  it('writes data-output-is-code only for an output that is code', async () => {
    expect(await render(fixtures.outputIsCode)).toMatch(/role="group"[^>]*data-output-is-code/);
    expect(await render(fixtures.default)).not.toContain('data-output-is-code');
  });

  it('keeps each line of a long output', async () => {
    const html = await render(fixtures.long);
    expect(html).toContain('Line 1\nLine 2');
    expect(html).toContain('Line 10</pre>');
  });

  it('is no live region and no control, with no style attribute and no inline handler', async () => {
    for (const fixture of Object.values(fixtures))
      expect(await render(fixture)).not.toMatch(
        /aria-live|role="status"|tabindex|\sstyle=|\son\w+=/,
      );
  });

  it('shows an output with no label under the list, and refuses an empty tool', async () => {
    const html = await render(unlabelled());
    expect(html.match(/<dt>/g)).toHaveLength(1);
    expect(html).toMatch(/<\/dl>\s*<pre>/);
    await expect(render({ ...fixtures.working, tool: ' ' })).rejects.toThrow(
      /tool: the text is empty/,
    );
  });
});

describe('W24-4 the ToolCallCard stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture as its args', () => {
    const named = stories as unknown as Record<string, { args?: unknown }>;
    for (const [name, fixture] of Object.entries(fixtures))
      expect(named[name.charAt(0).toUpperCase() + name.slice(1)]?.args, name).toEqual(fixture);
  });
});
