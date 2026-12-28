/// <reference types="vite/client" />
import { readFileSync } from 'node:fs';
import * as astroStart from '../../../packages/astro/src/guide/pages/01-principles/start-code.ts';
import * as astroLayout from '../../../packages/astro/src/guide/pages/02-layout/code.ts';
import * as astroIcons from '../../../packages/astro/src/guide/pages/06-icons/icon-code.ts';
import * as astroPictures from '../../../packages/astro/src/guide/pages/07-images/pictures.ts';
import * as astroCharts from '../../../packages/astro/src/guide/pages/08-charts/chart-code.ts';
import { shownCode as astroShown } from '../../../packages/astro/src/guide/pages/11-reading-progress/shown-code.ts';
import * as svelteStart from '../../../packages/svelte/src/guide/pages/01-principles/start-code.ts';
import * as svelteLayout from '../../../packages/svelte/src/guide/pages/02-layout/code.ts';
import * as svelteIcons from '../../../packages/svelte/src/guide/pages/06-icons/icon-code.ts';
import * as sveltePictures from '../../../packages/svelte/src/guide/pages/07-images/pictures.ts';
import * as svelteCharts from '../../../packages/svelte/src/guide/pages/08-charts/chart-code.ts';
import { shownCode as svelteShown } from '../../../packages/svelte/src/guide/pages/11-reading-progress/shown-code.ts';

export type Exception = {
  story: string;
  astro: string;
  svelte: string;
  reason: string;
};

const pages = 'guide/pages';
const PRINCIPLES = `${pages}/01-principles/Principles.stories.ts`;
const LAYOUT = `${pages}/02-layout/Layout.stories.ts`;
const ICONS = `${pages}/06-icons/Icons.stories.ts`;
const IMAGES = `${pages}/07-images/Images.stories.ts`;
const CHARTS = `${pages}/08-charts/Charts.stories.ts`;
const AGENTS = `${pages}/09-agents/Agents.stories.ts`;
const FORMS = `${pages}/10-forms/Forms.stories.ts`;
const PROGRESS = `${pages}/11-reading-progress/ReadingProgress.stories.ts`;

const ownCode = 'The page shows code for its own framework.';
const fileName = 'The name of the file has the ending of the framework.';

const sourceOf = (library: 'astro' | 'svelte', path: string): string =>
  readFileSync(
    new URL(`../../../packages/${library}/src/${pages}/${path}.${library}`, import.meta.url),
    'utf8',
  );

const codeOf = (block: string): string => block.split('\n').slice(1, -1).join('\n');

const shown = {
  astro: (path: string): string => astroShown(sourceOf('astro', path)),
  svelte: (path: string): string => svelteShown(sourceOf('svelte', path)),
};

const code = (story: string, astro: string, svelte: string): Exception => ({
  story,
  astro,
  svelte,
  reason: ownCode,
});
const example = (story: string, path: string): Exception =>
  code(story, shown.astro(path), shown.svelte(path));

const file = (story: string, name: string): Exception => ({
  story,
  astro: `${name}.astro`,
  svelte: `${name}.svelte`,
  reason: fileName,
});

const language = (story: string): Exception => ({
  story,
  astro: 'language-astro',
  svelte: 'language-svelte',
  reason: ownCode,
});

export const exceptions: readonly Exception[] = [
  {
    story: 'components/CopyButton/example/CopyButtonExample.stories.ts',
    astro: 'pnpm add @odere-pro/ui-components-kit-astro',
    svelte: 'pnpm add @odere-pro/ui-components-kit-svelte',
    reason: 'The command names the package of the library.',
  },
  {
    story: PRINCIPLES,
    astro: 'a set of Astro components',
    svelte: 'a set of Svelte components',
    reason: 'The sentence names the framework.',
  },
  {
    story: PRINCIPLES,
    astro: 'in your Astro 7 app',
    svelte: 'in your SvelteKit app',
    reason: 'The heading names the framework.',
  },
  {
    story: PRINCIPLES,
    astro: 'fixtures/astro-app',
    svelte: 'fixtures/sveltekit-app',
    reason: 'Each library has its own test app.',
  },
  {
    story: PRINCIPLES,
    astro: astroStart.install,
    svelte: svelteStart.install,
    reason: 'The command names the package of the library.',
  },
  code(PRINCIPLES, codeOf(astroStart.startCode), codeOf(svelteStart.startCode)),
  language(PRINCIPLES),
  language(LAYOUT),
  code(LAYOUT, codeOf(astroLayout.appCode), codeOf(svelteLayout.appCode)),
  code(LAYOUT, codeOf(astroLayout.documentCode), codeOf(svelteLayout.documentCode)),
  code(LAYOUT, codeOf(astroLayout.partCode), codeOf(svelteLayout.partCode)),
  code(ICONS, astroIcons.slotCode, svelteIcons.slotCode),
  code(ICONS, astroIcons.menuCode, svelteIcons.menuCode),
  code(IMAGES, astroPictures.figureCode, sveltePictures.figureCode),
  code(IMAGES, astroPictures.responsiveCode, sveltePictures.responsiveCode),
  code(CHARTS, astroCharts.barCode, svelteCharts.barCode),
  code(CHARTS, astroCharts.seriesCode, svelteCharts.seriesCode),
  example(AGENTS, '09-agents/example/AuraField'),
  example(AGENTS, '09-agents/example/AgentChat'),
  file(AGENTS, 'AgentChat'),
  example(FORMS, '10-forms/example/ReportForm'),
  file(FORMS, 'ReportForm'),
  example(PROGRESS, '11-reading-progress/example/Handbook'),
  example(PROGRESS, '11-reading-progress/example/HandbookSide'),
  file(PROGRESS, 'Handbook'),
  file(PROGRESS, 'HandbookSide'),
];

const inLine = (text: string): string => JSON.stringify(text).slice(1, -1);

export const withExceptions = (
  story: string,
  astroOutline: string,
  listed: readonly Exception[] = exceptions,
): string =>
  listed
    .filter((exception) => exception.story === story)
    .reduce((outline, { astro, svelte }) => {
      if (astro === svelte) throw new Error(`${story} needs no exception for ${astro}`);
      const parts = outline.split(inLine(astro));
      if (parts.length === 1) throw new Error(`${story} does not have the text ${astro}`);
      return parts.join(inLine(svelte));
    }, astroOutline);
