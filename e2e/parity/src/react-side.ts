import { createElement, type ComponentType } from 'react';
import { renderToString } from 'react-dom/server';
import StoryHost from '../../../packages/react/src/test/StoryHost.tsx';

export const reactHtml = (component: unknown, args: Record<string, unknown>): string =>
  renderToString(createElement(StoryHost, { component: component as ComponentType<never>, args }));
