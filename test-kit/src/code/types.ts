export type Library = 'astro' | 'svelte' | 'react';

export type StoryKind = 'component' | 'example' | 'page';

export type CodeFile = { readonly name: string; readonly code: string };

export type StoryCode = {
  readonly kind: StoryKind;
  readonly name: string;
  readonly files: readonly CodeFile[];
};

export type LoadedCode = StoryCode & { readonly parts: readonly NamedPart[] };

export type NamedPart = {
  readonly part: unknown;
  readonly name: string;
  readonly files: readonly CodeFile[];
};

export type ShownCode = {
  readonly storyId: string;
  readonly kind: StoryKind;
  readonly folder: string;
  readonly install: string;
  readonly layout: string;
  readonly needs: readonly string[];
  readonly files: readonly CodeFile[];
};
