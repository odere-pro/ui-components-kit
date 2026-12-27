import { readFileSync } from 'node:fs';
import * as astroStart from '../../../packages/astro/src/guide/pages/01-principles/start-code.ts';
import * as astroLayout from '../../../packages/astro/src/guide/pages/02-layout/code.ts';
import * as astroIcons from '../../../packages/astro/src/guide/pages/06-icons/icon-code.ts';
import * as astroPictures from '../../../packages/astro/src/guide/pages/07-images/pictures.ts';
import * as astroCharts from '../../../packages/astro/src/guide/pages/08-charts/chart-code.ts';
import { shownCode as astroShown } from '../../../packages/astro/src/guide/pages/11-reading-progress/shown-code.ts';
import * as reactStart from '../../../packages/react/src/guide/pages/01-principles/start-code.ts';
import * as reactLayout from '../../../packages/react/src/guide/pages/02-layout/code.ts';
import * as reactIcons from '../../../packages/react/src/guide/pages/06-icons/icon-code.ts';
import * as reactPictures from '../../../packages/react/src/guide/pages/07-images/pictures.ts';
import * as reactCharts from '../../../packages/react/src/guide/pages/08-charts/chart-code.ts';
import { shownCode as reactShown } from '../../../packages/react/src/guide/pages/11-reading-progress/shown-code.ts';
import type { ReactException } from './react-exceptions.ts';

const PRINCIPLES = 'guide/pages/01-principles/Principles.stories.ts';
const LAYOUT = 'guide/pages/02-layout/Layout.stories.ts';

const ICONS = 'guide/pages/06-icons/Icons.stories.ts';
const IMAGES = 'guide/pages/07-images/Images.stories.ts';

const CHARTS = 'guide/pages/08-charts/Charts.stories.ts';
const AGENTS = 'guide/pages/09-agents/Agents.stories.ts';
const FORMS = 'guide/pages/10-forms/Forms.stories.ts';
const PROGRESS = 'guide/pages/11-reading-progress/ReadingProgress.stories.ts';

const sourceOf = (file: string): string =>
  readFileSync(new URL(`../../../packages/${file}`, import.meta.url), 'utf8');

const inLine = (text: string): string => JSON.stringify(text).slice(1, -1);
const codeOf = (block: string): string => block.split('\n').slice(1, -1).join('\n');

const code = (story: string, astro: string, react: string): ReactException => ({
  story,
  astro: inLine(astro),
  react: inLine(react),
  reason: 'The page shows code for its own framework.',
});

const example = (story: string, path: string): ReactException =>
  code(
    story,
    astroShown(sourceOf(`astro/src/guide/pages/${path}.astro`)),
    reactShown(sourceOf(`react/src/guide/pages/${path}.tsx`)),
  );

const file = (story: string, name: string): ReactException => ({
  story,
  astro: `${name}.astro`,
  react: `${name}.tsx`,
  reason: 'The name of the file has the ending of the framework.',
  everywhere: true,
});

const words = (story: string, astro: string, react: string): ReactException => ({
  story,
  astro,
  react,
  reason: 'The sentence tells how this library does it.',
});

export const guideExceptions: readonly ReactException[] = [
  {
    story: PRINCIPLES,
    astro: 'a set of Astro components',
    react: 'a set of React components',
    reason: 'The sentence names the framework.',
  },
  {
    story: PRINCIPLES,
    astro: 'in your Astro 7 app',
    react: 'in your React app',
    reason: 'The heading names the framework.',
  },
  {
    story: PRINCIPLES,
    astro:
      'The command installs the newest version from npm. For a small app that uses the packages, look at ',
    react:
      'The packages are not on npm yet, so this command works after the first release. Until then, copy how ',
    reason: 'React is private until its first release.',
  },
  {
    story: PRINCIPLES,
    astro: ' in the repository.',
    react: ' in the repository installs them from files.',
    reason: 'React is private until its first release.',
  },
  {
    story: PRINCIPLES,
    astro: 'fixtures/astro-app',
    react: 'fixtures/react-app',
    reason: 'Each library has its own test app.',
  },
  {
    story: PRINCIPLES,
    astro: astroStart.install,
    react: reactStart.install,
    reason: 'The command names the package of the library.',
    everywhere: true,
  },
  code(PRINCIPLES, codeOf(astroStart.startCode), codeOf(reactStart.startCode)),
  code(LAYOUT, codeOf(astroLayout.appCode), codeOf(reactLayout.appCode)),
  code(LAYOUT, codeOf(astroLayout.documentCode), codeOf(reactLayout.documentCode)),
  code(LAYOUT, codeOf(astroLayout.partCode), codeOf(reactLayout.partCode)),
  code(ICONS, astroIcons.slotCode, reactIcons.slotCode),
  code(ICONS, astroIcons.menuCode, reactIcons.menuCode),
  code(IMAGES, astroPictures.figureCode, reactPictures.figureCode),
  code(IMAGES, astroPictures.responsiveCode, reactPictures.responsiveCode),
  code(CHARTS, astroCharts.barCode, reactCharts.barCode),
  code(CHARTS, astroCharts.seriesCode, reactCharts.seriesCode),
  example(AGENTS, '09-agents/example/AuraField'),
  example(AGENTS, '09-agents/example/AgentChat'),
  file(AGENTS, 'AgentChat'),
  example(FORMS, '10-forms/example/ReportForm'),
  file(FORMS, 'ReportForm'),
  example(PROGRESS, '11-reading-progress/example/Handbook'),
  example(PROGRESS, '11-reading-progress/example/HandbookSide'),
  file(PROGRESS, 'Handbook'),
  file(PROGRESS, 'HandbookSide'),
  words(FORMS, 'So the script calls requestSubmit().', 'So its onClick calls requestSubmit().'),
  words(
    FORMS,
    'The script shows the message with formMessages.setMessage of @odere-pro/ui-components-kit-core, and a call with no text takes it away. The Field needs the prop invalidLabel for that.',
    'The Field shows a message when it gets the prop message, and undefined takes it away. The prop message needs the prop invalidLabel.',
  ),
  words(LAYOUT, 'the mesh in the slot', 'the mesh in the prop'),
  words(LAYOUT, 'Put an AppNav in the slot', 'Put an AppNav in the prop'),
  words(LAYOUT, 'Put a Toc in the slot', 'Put a Toc in the prop'),
  words(
    IMAGES,
    'the Figure stops the build when alt is missing',
    'the Figure throws an error when alt is missing',
  ),
  words(
    FORMS,
    'Give each invalid Field its message with formMessages.setMessage,',
    'Give each invalid Field its text in the prop message,',
  ),
  words(
    AGENTS,
    'start your agent and call compose.setWorking(composer, text).',
    'start your agent and give the Composer a text in the prop working.',
  ),
  words(
    AGENTS,
    'Call compose.setWorking(composer, undefined).',
    'Set the prop working of the Composer to undefined.',
  ),
  words(
    AGENTS,
    'Each event bubbles, so 1 listener on the chat is enough.',
    'Each event is a prop of its component: for send, write onSend.',
  ),
  words(
    AGENTS,
    'The object compose comes from @odere-pro/ui-components-kit-core, so install that package too.',
    'The aura follows the prop working of the Composer.',
  ),
  words(
    AGENTS,
    'In the browser, call aura.setWorking with the words to start it, and with undefined to stop it.',
    'To start it, set working to true and write the stateLabel. To stop it, set working to false.',
  ),
];

const ownState =
  'The reader copies this example, so it keeps its messages and its state in React and has no template and no custom element.';

export const ownMarkup: readonly { readonly story: string; readonly reason: string }[] = [
  { story: 'guide/pages/09-agents/AgentChat.stories.ts', reason: ownState },
  { story: 'guide/pages/10-forms/ReportForm.stories.ts', reason: ownState },
  {
    story: 'guide/pages/11-reading-progress/Handbook.stories.ts',
    reason:
      'The reader copies this example, so its style is a <style> of React 19 with class names.',
  },
];
