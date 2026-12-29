import { auraControls } from '../../../packages/react/src/components/AgentAura/stories/aura-controls.ts';
import { guideExceptions } from './react-guide-exceptions.ts';

export type ReactException = {
  readonly story: string;
  readonly astro: string;
  readonly react: string;
  readonly reason: string;
  readonly everywhere?: boolean;
};

export type WaitingStory = { readonly story: string; readonly reason: string };

const noScopedStyle =
  'Astro writes the style of this file in a scoped <style>. React has none, so the element holds the same style.';

const auraGrid =
  'display:grid;gap:var(--ui-space-5);padding:var(--ui-space-3);max-inline-size:360px';
const auraPage =
  'display:grid;gap:var(--ui-space-6);padding:var(--ui-space-6);max-inline-size:400px';

const auraControlPage =
  'display:grid;gap:var(--ui-space-6);max-inline-size:400px;padding:var(--ui-space-5)';

const auraStories: readonly ReactException[] = [
  ...[
    ['page', auraPage],
    ['surface', `${auraPage};background:var(--ui-color-surface)`],
    ['side', `${auraPage};background:var(--ui-color-side)`],
  ].map(([ground = '', style = '']) => ({
    story: 'components/AgentAura/stories/AgentAuraControls.stories.ts',
    astro: `<div class="aura-controls" data-ground="${ground}">`,
    react: `<div class="aura-controls" data-ground="${ground}" style="${style}">`,
    reason: noScopedStyle,
  })),
  {
    story: 'components/AgentAura/stories/AgentAuraControls.stories.ts',
    astro: '<div class="aura-row">',
    react:
      '<div class="aura-row" style="display:flex;flex-wrap:wrap;align-items:center;gap:var(--ui-space-5)">',
    reason: noScopedStyle,
  },
  ...[
    'class="aura-focus"',
    'data-case="no agent works"',
    'data-case="an agent works"',
    'data-case="an agent works, with the focus"',
  ].map((name) => ({
    story: 'components/AgentAura/stories/AgentAuraFocus.stories.ts',
    astro: `<div ${name}>`,
    react: `<div ${name} style="${auraGrid}">`,
    reason: noScopedStyle,
  })),
  ...Object.entries(auraControls).map(([control, { state }]) => ({
    story: 'components/AgentAura/stories/AgentAuraOnControls.stories.ts',
    astro: `data-aura-control="${control}" data-state="${state}">`,
    react: `data-aura-control="${control}" data-state="${state}" style="${auraControlPage}">`,
    reason: noScopedStyle,
  })),
  {
    story: 'components/AgentAura/stories/AgentAuraOnControls.stories.ts',
    astro: '<p data-words="">',
    react: '<p data-words="" style="margin:0;color:var(--ui-color-muted)">',
    reason: noScopedStyle,
  },
];

export const reactExceptions: readonly ReactException[] = [
  ...auraStories,
  ...guideExceptions,
  {
    story: 'components/ChatBubble/example/ChatBubbleExample.stories.ts',
    astro: '<ol role="list">',
    react: '<ol role="list" style="padding:0;list-style:none">',
    reason: noScopedStyle,
  },
  {
    story: 'components/ChatBubble/example/ChatBubbleExample.stories.ts',
    astro: '<p>\n        "The order list',
    react: '<p style="color:var(--ui-color-muted)">\n        "The order list',
    reason: noScopedStyle,
  },
  {
    story: 'components/CopyButton/example/CopyButtonExample.stories.ts',
    astro: 'pnpm add @odere-pro/ui-components-kit-astro',
    react: 'pnpm add @odere-pro/ui-components-kit-react',
    reason: 'The command names the package of the library.',
  },
  {
    story: 'components/Divider/example/DividerExample.stories.ts',
    astro: '<div class="topics">',
    react: '<div style="display:grid;gap:var(--ui-space-7)">',
    reason: noScopedStyle,
  },
  {
    story: 'components/Kbd/example/KbdExample.stories.ts',
    astro: '<ul role="list">',
    react:
      '<ul role="list" style="display:grid;gap:var(--ui-space-3);margin:0;padding:0;list-style:none">',
    reason: noScopedStyle,
  },
  {
    story: 'components/Kbd/example/KbdExample.stories.ts',
    astro: '<li>',
    react: '<li style="display:flex;justify-content:space-between;gap:var(--ui-space-7)">',
    reason: noScopedStyle,
    everywhere: true,
  },
  {
    story: 'components/Kicker/example/KickerExample.stories.ts',
    astro: '<header>',
    react: '<header style="display:grid;gap:var(--ui-space-3)">',
    reason: noScopedStyle,
  },
  {
    story: 'components/Legend/example/LegendExample.stories.ts',
    astro: '<polyline class="store-1" points="0,80 100,60 200,40 300,10">',
    react:
      '<polyline class="store-1" points="0,80 100,60 200,40 300,10" style="fill:none;stroke-width:2;stroke:var(--ui-color-series-1)">',
    reason: noScopedStyle,
  },
  {
    story: 'components/Legend/example/LegendExample.stories.ts',
    astro: '<polyline class="store-2" points="0,90 100,80 200,75 300,65">',
    react:
      '<polyline class="store-2" points="0,90 100,80 200,75 300,65" style="fill:none;stroke-width:2;stroke:var(--ui-color-series-2)">',
    reason: noScopedStyle,
  },
  {
    story: 'components/List/stories/ListCases.stories.ts',
    astro: '<div data-small="">',
    react:
      '<div data-small="" style="margin-block-start:var(--ui-space-6);color:var(--ui-color-muted);font-size:var(--ui-type-small-size);line-height:var(--ui-type-small-line-height)">',
    reason: noScopedStyle,
  },
  {
    story: 'components/ProvenanceBadge/example/ProvenanceBadgeExample.stories.ts',
    astro: '<p aria-describedby="summary-writer">',
    react: '<p aria-describedby="summary-writer" style="color:var(--ui-color-muted)">',
    reason: noScopedStyle,
  },
];

export const waitingStories: readonly WaitingStory[] = [];

export const asReact = (
  story: string,
  astroOutline: string,
  listed: readonly ReactException[] = reactExceptions,
): string =>
  listed
    .filter((exception) => exception.story === story)
    .reduce((outline, { astro, react, everywhere }) => {
      const parts = outline.split(astro);
      if (parts.length === 1) return outline;
      if (parts.length > 2 && everywhere !== true)
        throw new Error(`${story} has the text ${astro} more than 1 time`);
      return parts.join(react);
    }, astroOutline);
