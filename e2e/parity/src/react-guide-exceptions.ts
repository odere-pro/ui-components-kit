import * as astroStart from '../../../packages/astro/src/guide/pages/01-principles/start-code.ts';
import * as astroLayout from '../../../packages/astro/src/guide/pages/02-layout/code.ts';
import * as reactStart from '../../../packages/react/src/guide/pages/01-principles/start-code.ts';
import * as reactLayout from '../../../packages/react/src/guide/pages/02-layout/code.ts';
import type { ReactException } from './react-exceptions.ts';

const PRINCIPLES = 'guide/pages/01-principles/Principles.stories.ts';
const LAYOUT = 'guide/pages/02-layout/Layout.stories.ts';

const inLine = (text: string): string => JSON.stringify(text).slice(1, -1);
const codeOf = (block: string): string => inLine(block.split('\n').slice(1, -1).join('\n'));

const code = (story: string, astro: string, react: string): ReactException => ({
  story,
  astro: codeOf(astro),
  react: codeOf(react),
  reason: 'The page shows code for its own framework.',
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
    astro: [
      ' Until then, copy how "',
      '                  <code>',
      '                    "fixtures/astro-app"',
      '                  " in the repository installs them from files."',
    ].join('\n'),
    react: '"',
    reason: 'React has no test app yet, so the sentence about it is not there.',
  },
  {
    story: PRINCIPLES,
    astro: astroStart.install,
    react: reactStart.install,
    reason: 'The command names the package of the library.',
    everywhere: true,
  },
  code(PRINCIPLES, astroStart.startCode, reactStart.startCode),
  code(LAYOUT, astroLayout.appCode, reactLayout.appCode),
  code(LAYOUT, astroLayout.documentCode, reactLayout.documentCode),
  code(LAYOUT, astroLayout.partCode, reactLayout.partCode),
];
