import type { Component } from 'svelte';
import { render } from 'svelte/server';
import StoryHost from '../../../packages/svelte/src/test/StoryHost.svelte';

type Args = Record<string, unknown>;

const Host = StoryHost as unknown as Component<{ component: unknown; args: Args }>;

export const svelteHtml = (component: unknown, args: Args): string =>
  render(Host, { props: { component, args } }).body;
