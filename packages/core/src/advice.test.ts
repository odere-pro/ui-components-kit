import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { agentParts, components, layouts } from './index.ts';

const folder = join(import.meta.dirname, '../advice/');
const names = readdirSync(folder)
  .filter((file) => file.endsWith('.md'))
  .map((file) => file.slice(0, -3));
const texts = new Map(names.map((name) => [name, readFileSync(`${folder}${name}.md`, 'utf8')]));
const textOf = (name: string): string => texts.get(name) ?? '';
const linesOf = (name: string, title: string): string[] =>
  (textOf(name).split(`## ${title}\n`)[1] ?? '')
    .split('\n## ')[0]!
    .split('\n')
    .filter((line) => line.startsWith('- '));
const descriptionOf = (name: string): string =>
  /^description: "(.*)"$/m.exec(textOf(name))?.[1] ?? '';
const says = (text: string, name: string): boolean =>
  new RegExp(String.raw`\b${name}(?:s|es)?\b`).test(text);
const EXAMPLE = /\bsuch as\b|\bfor example\b|"/;

describe('the advice', () => {
  it('has 1 file for each component', () => {
    const known = [...components, ...layouts, ...agentParts].map(({ name }) => name);
    expect(names).toEqual([...known].sort());
  });

  it.each(names)('%s says what it is in 2 to 4 short sentences', (name) => {
    const sentences = descriptionOf(name).split(/(?<=\.) /);
    expect(sentences.length).toBeGreaterThanOrEqual(2);
    expect(sentences.length).toBeLessThanOrEqual(4);
    for (const sentence of sentences) expect(sentence.split(' ').length).toBeLessThanOrEqual(25);
  });

  it.each(names)('%s gives 2 needs or more, with an example', (name) => {
    const needs = linesOf(name, 'Use it when');
    expect(needs.length).toBeGreaterThanOrEqual(2);
    expect(needs.join('\n')).toMatch(EXAMPLE);
  });

  it('gives each need to 1 component only', () => {
    const needs = names.flatMap((name) => linesOf(name, 'Use it when'));
    expect(needs.filter((need, index) => needs.indexOf(need) !== index)).toEqual([]);
  });

  it('names each component as the better one in the file of another', () => {
    const better = (name: string) => linesOf(name, 'Use something else when').join('\n');
    const lost = names.filter(
      (name) => !names.some((other) => other !== name && says(better(other), name)),
    );
    expect(lost).toEqual([]);
  });
});
