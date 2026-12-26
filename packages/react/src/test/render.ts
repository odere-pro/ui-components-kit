import { describe, expect, it } from 'vitest';

export const idOf = (html: string, part: string): string | undefined => {
  const tag = new RegExp(`<[a-z]+[^>]*data-part="${part}"[^>]*>`).exec(html)?.[0] ?? '';
  return /\sid="([^"]+)"/.exec(tag)?.[1];
};

export const expectStories = (stories: object, fixtures: Readonly<Record<string, object>>) =>
  describe('the stories come from the core fixtures', () => {
    it.each(Object.entries(fixtures))('has a story for the fixture %s', (name, fixture) => {
      const named = stories as Record<string, { args?: object }>;
      const story = named[name.charAt(0).toUpperCase() + name.slice(1)];
      expect(story?.args).toMatchObject(fixture);
    });
  });
