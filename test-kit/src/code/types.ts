export type Library = 'astro' | 'svelte';

export type CodeFile = { readonly name: string; readonly code: string };

export type StoryCode = {
  readonly kind: 'component' | 'example' | 'page';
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
  readonly folder: string;
  readonly install: string;
  readonly layout: string;
  readonly needs: readonly string[];
  readonly files: readonly CodeFile[];
};
