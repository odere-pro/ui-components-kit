import { experimental_AstroContainer } from 'astro/container';
import type { AstroComponentFactory } from 'astro/runtime/server/index.js';
import { resolveStoryTree } from '@storybook-astro/framework/server-app';
import type { StoryRequest } from './story.ts';
import StoryNode from './StoryNode.astro';

const PACKAGE = '/packages/astro/src/';
const files = import.meta.glob<{ default: AstroComponentFactory }>('../../src/**/*.astro');

const loaderOf = (moduleId: string) => {
  const at = moduleId.lastIndexOf(PACKAGE);
  return files[`../../src/${moduleId.slice(at + PACKAGE.length)}`];
};

const moduleIdsIn = (value: unknown): string[] => {
  if (Array.isArray(value)) return value.flatMap(moduleIdsIn);
  if (value === null || typeof value !== 'object') return [];
  const { __astroComponent: isPart, moduleId } = value as Record<string, unknown>;
  if (isPart === true && typeof moduleId === 'string') return [moduleId];
  return Object.values(value).flatMap(moduleIdsIn);
};

const container = experimental_AstroContainer.create();

export const renderStory = async (request: StoryRequest): Promise<string> => {
  const { args, slots, node, component } = request;
  const parts = new Map<string, AstroComponentFactory>();
  await Promise.all(
    [...new Set([component, ...moduleIdsIn([args, slots, node])])].map(async (id) => {
      const loaded = await loaderOf(id)?.();
      if (loaded !== undefined) parts.set(id, loaded.default);
    }),
  );
  const tree = await resolveStoryTree(request, Object.fromEntries(parts), undefined);
  return (await container).renderToString(StoryNode, { props: { node: tree } });
};
