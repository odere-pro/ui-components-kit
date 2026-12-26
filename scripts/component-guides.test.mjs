import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { folderProblems } from './component-folders.mjs';
import { guides, needsOf } from './component-guides.mjs';

const root = mkdtempSync(join(tmpdir(), 'component-guides-'));
after(() => rmSync(root, { recursive: true, force: true }));

const card = 'packages/astro/src/components/Card';
const write = (path, text) => {
  mkdirSync(dirname(join(root, path)), { recursive: true });
  writeFileSync(join(root, path), text);
};

const importOf = (path, name) => `import ${name === undefined ? '' : `${name} from `}'${path}';`;

write(
  `${card}/Card.astro`,
  [
    importOf('@odere-pro/ui-components-kit-css/components/card.css'),
    importOf('../Button/Button.astro', 'Button'),
    importOf('../../page-binds.ts', '{ bindOnPages }'),
    importOf('./ids.ts', '{ ids }'),
  ].join('\n'),
);
write(`${card}/ids.ts`, '');
write(`${card}/example/Card.astro`, '');
write('packages/core/advice/Card.md', '---\ndescription: "A box with 1 topic."\n---\n');

const guide = () => guides(root)[0].text;

test('a guide tells what is in the folder and what the component needs', () => {
  assert.deepEqual(needsOf(join(root, card), 'Card', 'astro').parts, ['Button']);
  assert.match(guide(), /\*\*Bottom line:\*\* A box with 1 topic\./);
  assert.match(guide(), /\| `ids\.ts` \| A helper of the component \|/);
  assert.match(guide(), /\| `example\/Card\.astro` \| The example/);
  assert.match(guide(), /Other components: \[Button\]\(\.\.\/Button\)/);
  assert.match(guide(), /Shared files: \[page-binds\.ts\]\(\.\.\/\.\.\/page-binds\.ts\)/);
  assert.match(guide(), /Packages: `@odere-pro\/ui-components-kit-css`/);
});

test('a guide keeps the facts that a person wrote, and gets each new file', () => {
  write(`${card}/AGENTS.md`, `old text\n\n## Facts\n\n- The box has no shadow.\n`);
  write(`${card}/more.ts`, '');
  assert.match(guide(), /`more\.ts`[\s\S]*\n## Facts\n\n- The box has no shadow\.\n$/);
  assert.doesNotMatch(guide(), /old text|`AGENTS\.md`/);
});

test('a file of 1 component that is missing or outside its folder is a problem', () => {
  write(`${card}/Card.test.ts`, '');
  write(`${card}/Card.stories.ts`, importOf('../../test/TwoCards.astro', 'Two'));
  write(`${card}/example/CardExample.stories.ts`, '');
  write('packages/astro/examples/patterns/page.astro', '');
  assert.deepEqual(folderProblems(root, 'astro'), [
    'packages/astro: src/test/TwoCards.astro is used by src/components/Card only. Move it to that folder',
  ]);
  write('packages/astro/examples/Card.astro', '');
  rmSync(join(root, card, 'example/Card.astro'));
  write(`${card}/stories/Card.stories.ts`, importOf('../../../test/TwoCards.astro', 'Two'));
  const problems = folderProblems(root, 'astro').join('\n');
  assert.match(problems, /Card has no example\/Card\.astro/);
  assert.match(problems, /Card needs 1 of/);
  assert.match(problems, /examples\/Card\.astro is outside the folder/);
});

const chip = 'packages/react/src/components/Chip';

test('a guide of React names its .tsx files, its needs and the Astro version', () => {
  write(
    `${chip}/Chip.tsx`,
    [
      importOf('react', '{ useId }'),
      importOf('@odere-pro/ui-components-kit-core', '{ partId }'),
      importOf('@odere-pro/ui-components-kit-react/Button', 'Button'),
      importOf('@odere-pro/ui-components-kit-react/Icon', 'Icon'),
      importOf('../Link/Link.tsx', 'Link'),
      importOf('../../checked.ts', '{ checked }'),
    ].join('\n'),
  );
  write('packages/react/src/components/Button/Button.tsx', '');
  write('packages/react/src/components/Link/Link.tsx', '');
  write('packages/react/src/Icon.tsx', '');
  write('packages/core/advice/Chip.md', '---\ndescription: "A small label."\n---\n');
  write('packages/core/advice/Button.md', '---\ndescription: "A button."\n---\n');
  write('packages/core/advice/Link.md', '---\ndescription: "A link."\n---\n');
  const needs = needsOf(join(root, chip), 'Chip', 'react');
  assert.deepEqual(needs.parts, ['Button', 'Link']);
  assert.deepEqual(needs.shared.map((path) => path.split('/src/').at(-1)).sort(), [
    'Icon.tsx',
    'checked.ts',
  ]);
  assert.deepEqual(needs.packages, ['core']);
  const text = guides(root).find(({ path }) => path.includes('components/Chip/')).text;
  assert.match(text, /for React: its files/);
  assert.match(text, /\| `Chip\.tsx` \| The component/);
  assert.match(
    text,
    /\[The Astro version\]\(\.\.\/\.\.\/\.\.\/\.\.\/astro\/src\/components\/Chip\)/,
  );
  assert.match(text, /tags: \[react, component\]/);
});

test('a React component needs its .tsx files', () => {
  const problems = folderProblems(root, 'react').join('\n');
  assert.match(problems, /packages\/react: Chip has no example\/Chip\.tsx/);
  assert.doesNotMatch(problems, /Chip has no Chip\.tsx/);
  write(`${chip}/Chip.test.ts`, importOf('../../test/Two.tsx', 'Two'));
  assert.match(folderProblems(root, 'react').join('\n'), /src\/test\/Two\.tsx is used by/);
});

test('a private library can keep a shared helper that only 1 built component uses', () => {
  write('packages/react/package.json', '{ "private": true }');
  const problems = folderProblems(root, 'react').join('\n');
  assert.doesNotMatch(problems, /is used by/);
  assert.match(problems, /Chip has no example\/Chip\.tsx/);
  rmSync(join(root, 'packages/react/package.json'));
});
