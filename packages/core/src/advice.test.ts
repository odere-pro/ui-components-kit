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
const groups = JSON.parse(readFileSync(`${folder}needs.json`, 'utf8')) as {
  title: string;
  rows: { need: string; use: string; apart: string }[];
}[];
const rows = groups.flatMap((group) => group.rows);
const cases = JSON.parse(readFileSync(`${folder}cases.json`, 'utf8')) as {
  need: string;
  use: string;
  not: { name: string; why: string }[];
}[];
const patterns = readdirSync(join(import.meta.dirname, '../../../docs/patterns'))
  .filter((file) => file.endsWith('.md') && file !== 'README.md')
  .map((file) => `patterns/${file.slice(0, -3)}`);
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

describe('the choice by need', () => {
  it('has a row for each component, and names no other', () => {
    expect([...new Set(rows.map(({ use }) => use))].sort()).toEqual(names);
  });

  it('gives each need 1 answer', () => {
    const needs = rows.map(({ need }) => need.toLowerCase());
    expect(needs.filter((need, index) => needs.indexOf(need) !== index)).toEqual([]);
  });

  it('does not give the answer in the need', () => {
    const told = rows.filter(({ need, use }) => new RegExp(String.raw`\b${use}s?\b`).test(need));
    expect(told).toEqual([]);
  });

  it('says in each row what sets the component apart', () => {
    expect(rows.filter(({ apart }) => apart.trim() === '')).toEqual([]);
  });
});

describe('the cases of a choice', () => {
  const near = cases.flatMap(({ use, not }) => not.map(({ name }) => [use, name] as const));

  it('name only components and patterns that exist', () => {
    const known = [...names, ...patterns];
    expect(near.flatMap((pair) => pair.filter((name) => !known.includes(name)))).toEqual([]);
  });

  it('are 2 or more for each component and each pattern', () => {
    const few = [...names, ...patterns].filter(
      (name) => cases.filter(({ use }) => use === name).length < 2,
    );
    expect(few).toEqual([]);
  });

  it('have 1 to 3 near wrong ones, each with a reason', () => {
    const bad = cases.filter(
      ({ use, not }) =>
        not.length < 1 ||
        not.length > 3 ||
        new Set([use, ...not.map(({ name }) => name)]).size !== not.length + 1 ||
        not.some(({ why }) => why.trim() === ''),
    );
    expect(bad).toEqual([]);
  });

  it('have needs that differ and that name no component', () => {
    const needs = cases.map(({ need }) => need);
    expect(new Set(needs).size).toBe(needs.length);
    const own = (name: string, text: string) => /[a-z][A-Z]/.test(name) && says(text, name);
    const told = cases.filter(
      ({ need, use }) => says(need, use) || names.some((name) => own(name, need)),
    );
    expect(told.map(({ need }) => need)).toEqual([]);
  });

  it('put near ones together that name each other in their advice', () => {
    const linesFor = (name: string) => linesOf(name, 'Use something else when').join('\n');
    const lost = near
      .filter((pair) => pair.every((name) => names.includes(name)))
      .filter(
        ([use, other]) =>
          !says(linesFor(other), use) || !says(textOf(use).split('## Use it when')[1] ?? '', other),
      );
    expect(lost).toEqual([]);
  });
});
