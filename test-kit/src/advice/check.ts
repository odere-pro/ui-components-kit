import { globSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { agentParts, components, layouts } from '@odere-pro/ui-components-kit-core';
import { adviceOf, piecesOf, storyOf } from './advice.ts';

const WANTED = ['Use it when', 'Use something else when', 'Needs', 'Mistakes'];
const names = [...components, ...layouts, ...agentParts].map(({ name }) => name).sort();

export const checkAdvice = (root: string, files: ReadonlyMap<string, string>): void => {
  const entries = globSync('src/components/**/*.stories.{ts,tsx}', { cwd: root }).map((path) => ({
    type: 'story',
    id: /\bid: '([^']+)'/.exec(readFileSync(`${root}/${path}`, 'utf8'))?.[1] ?? '',
    importPath: `./${path}`,
  }));

  const pageOf = (name: string): string => files.get(`${name}.md`) ?? '';
  const textsOf = (name: string): string[] => {
    const { description, sections } = adviceOf(pageOf(name));
    return [description, ...sections.flatMap(({ items }) => items)];
  };
  const shownText = (text: string): string =>
    piecesOf(text, names)
      .map((piece) => (piece.kind === 'code' ? `\`${piece.text}\`` : piece.text))
      .join('');

  describe('the panel "When to use"', () => {
    it.each(names)('shows the advice of %s with the same words as the facts', (name) => {
      const { description, sections } = adviceOf(pageOf(name));
      const titles = WANTED.filter((title) => pageOf(name).includes(`\n## ${title}\n`));
      expect(description).not.toBe('');
      expect(titles).toEqual(
        expect.arrayContaining(['Use it when', 'Use something else when', 'Mistakes']),
      );
      expect(sections.map(({ title }) => title)).toEqual(titles);
      expect(pageOf(name)).toContain(`# ${name}\n\n${shownText(description)}\n`);
      for (const { title, items } of sections)
        expect(`${pageOf(name)}\n`).toContain(
          `\n## ${title}\n\n${items.map((item) => `- ${shownText(item)}`).join('\n')}\n\n`,
        );
    });

    it('links each component that a text names to a story that exists', () => {
      const linked = new Set(
        names
          .flatMap(textsOf)
          .flatMap((text) => piecesOf(text, names))
          .flatMap((piece) => (piece.kind === 'part' ? [piece.name] : [])),
      );
      expect(linked.size).toBeGreaterThan(0);
      for (const name of linked) expect(storyOf(name, entries), name).toMatch(/^[a-z0-9-]+$/);
    });
  });
};
