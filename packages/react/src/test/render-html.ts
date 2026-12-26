import { createElement, type ComponentType } from 'react';
import { renderToString } from 'react-dom/server';
import { PageTexts } from '../markdown/PageTexts.tsx';
import { plainHtml } from './plain-html.ts';
import StoryHost from './StoryHost.tsx';

type Options = { props?: object; slots?: Record<string, unknown> };

const hostOf = (component: ComponentType<never>, { props = {}, slots = {} }: Options, key = 0) =>
  createElement(StoryHost, { component, args: { ...props, slots }, key });

export const renderHtml = (
  component: ComponentType<never>,
  options: Options = {},
): Promise<string> =>
  Promise.resolve().then(() => plainHtml(renderToString(hostOf(component, options))));

export const renderOnOnePage = (
  component: ComponentType<never>,
  pages: readonly Options[],
): Promise<string[]> =>
  Promise.resolve().then(() =>
    renderToString(
      createElement(PageTexts, {
        children: pages.map((options, i) =>
          createElement('data-page', { key: i }, hostOf(component, options)),
        ),
      }),
    )
      .split('<data-page>')
      .slice(1)
      .map((html) => plainHtml(html.replace(/<\/data-page>$/, ''))),
  );
