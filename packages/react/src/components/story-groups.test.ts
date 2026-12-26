import { globSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { layouts } from '@odere-pro/ui-components-kit-core';
import { describe, expect, it } from 'vitest';
import { otherNames } from '../../.storybook/groups.ts';
import { allContracts } from '../test/contracts.ts';
import { groupProblem, shownNames, titleOf, visiblePartsOf } from '../test/story-groups.ts';

const src = fileURLToPath(new URL('..', import.meta.url));
const sources = Object.fromEntries(
  globSync('**/*.{tsx,stories.ts}', { cwd: src }).map((file) => [
    file,
    readFileSync(`${src}${file}`, 'utf8'),
  ]),
);
const layoutNames = layouts.map(({ name }) => name);
const stories = Object.keys(sources).filter(
  (file) => file.endsWith('.stories.ts') && !/^(guide|a11y-fault)\//.test(file),
);

const built = Object.keys(otherNames).filter(
  (name) => sources[`components/${name}/${name}.tsx`] !== undefined,
);

const problemWith = (file: string, title: string) =>
  groupProblem(
    file,
    { ...sources, [file]: `export default {\n  title: '${title}',\n};\n` },
    layoutNames,
  );

describe('the sidebar shows which part is a component and which is a composition', () => {
  it('finds the stories of each part', () => {
    const parts = Object.keys(sources).filter((file) => /^components\/.*\.tsx$/.test(file));
    const folders = new Set(stories.map((file) => file.split('/')[1]));
    expect(parts.length).toBeGreaterThan(16);
    expect(parts.filter((file) => !folders.has(file.split('/')[1] ?? ''))).toEqual([]);
  });

  it.each(stories)('%s is in the group that its imports give', (file) => {
    expect(groupProblem(file, sources, layoutNames)).toBeUndefined();
  });

  it('reads the internal files of a part, and does not count VisuallyHidden', () => {
    expect(visiblePartsOf('components/DocLayout/DocLayout.tsx', sources).sort()).toEqual([
      'Frame',
      'Kicker',
    ]);
    expect(visiblePartsOf('components/List/List.tsx', sources)).toEqual([]);
  });

  it.each([
    [
      'Dialog',
      'Components/Actions/Dialog (modal)',
      /renders Button, so it is a composition.*'Comp/,
    ],
    [
      'Checkbox',
      'Compositions/Data/Checkbox',
      /renders no other visible part, so it is a component/,
    ],
    ['Frame', 'Compositions/Content/Frame', /Frame is a layout.*'Layouts\/Frame'/],
    ['Checkbox', 'Components/Checkbox', /Use the title 'Components\/<Subgroup>\/Checkbox'/],
    ['Checkbox', 'Components/Status/Chekcbox', /Use the title 'Components\/<Subgroup>\/Checkbox'/],
    [
      'Checkbox',
      'Components/Statuses/Checkbox',
      /'Statuses' is not a subgroup.*Actions, Forms, AI overlay, Overlays, Text/,
    ],
    ['Dialog', 'Compositions/Status/Dialog (modal)', /'Status' is not a subgroup.*Overlays, Forms/],
    ['Checkbox', 'Agent parts/Checkbox', /is not in the group of its level/],
  ])('refuses %s with the title %s', (name, title, problem) => {
    expect(problemWith(`components/${name}/${name}.stories.ts`, title)).toMatch(problem);
  });

  it.each([
    ['Dialog', 'Compositions/Overlays/Dialog', /Use the title '[^']+\/Dialog \(modal\)'/],
    ['Dialog', 'Compositions/Overlays/Dialog/With a field', /\/Dialog \(modal\)'/],
    ['Dialog', 'Compositions/Overlays/Dialog (window)', /\/Dialog \(modal\)'/],
    ['Checkbox', 'Components/Status/Checkbox (label)', /Use the title '[^']+\/Checkbox'/],
    [
      'Field',
      'Components/Forms/Field',
      /\/Field \(text input\)' or '.+\/Field \(number input\)' or/,
    ],
    ['Field', 'Components/Forms/Field (colour input)', /\/Field \(number input\)' or/],
    ['Field', 'Components/Forms/Field (text input, number input)', /\/Field \(text input\)' or/],
  ])(
    'refuses %s with the title %s, because each other name is from 1 list',
    (name, title, problem) => {
      expect(problemWith(`components/${name}/${name}.stories.ts`, title)).toMatch(problem);
    },
  );

  it('shows a part with its other name, also in the title of each story below it', () => {
    expect(shownNames('Dialog')).toEqual(['Dialog (modal)']);
    for (const end of ['', '/With a field'])
      expect(
        problemWith(
          'components/Dialog/Dialog.stories.ts',
          `Compositions/Overlays/Dialog (modal)${end}`,
        ),
      ).toBeUndefined();
  });

  it('gives an other name only to a part that exists', () => {
    const known = allContracts.map(({ name }) => name);
    expect(Object.keys(otherNames).filter((name) => !known.includes(name))).toEqual([]);
  });

  it('permits each of the other names of a part with more than 1', () => {
    for (const name of shownNames('Field'))
      expect(
        problemWith('components/Field/Field.stories.ts', `Components/Forms/${name}`),
      ).toBeUndefined();
  });

  it('shows each other name in the sidebar, 1 time', () => {
    const titles = [...new Set(stories.map((file) => titleOf(sources[file])))];
    for (const name of built.flatMap(shownNames))
      expect(
        titles.filter((title) => title?.endsWith(`/${name}`)),
        name,
      ).toHaveLength(1);
  });

  it.each(stories)('%s has a fixed id, so a new title keeps its address and its images', (file) => {
    expect(sources[file]).toMatch(/^export default \{[^}]*\bid: '[a-z0-9-]+'/m);
  });

  it('permits an example with no component of its own in Compositions only', () => {
    const file = 'components/ConfirmDelete/ConfirmDelete.stories.ts';
    expect(problemWith(file, 'Compositions/Overlays/Confirm a delete')).toBeUndefined();
    expect(problemWith(file, 'Components/Actions/Confirm a delete')).toMatch(/no component/);
  });

  it('permits a whole screen in Examples only', () => {
    const file = 'screens/overview/Overview.stories.ts';
    expect(problemWith(file, 'Examples/Overview')).toBeUndefined();
    expect(problemWith(file, 'Compositions/Data/Overview')).toMatch(
      /whole screen.*'Examples\/<Name>'/,
    );
    expect(problemWith('compositions/row-menu/RowMenu.stories.ts', 'Examples/Row menu')).toMatch(
      /not in the group/,
    );
  });

  it('refuses a story file with no title', () => {
    const file = 'components/Checkbox/Checkbox.stories.ts';
    expect(groupProblem(file, { ...sources, [file]: '' }, layoutNames)).toMatch(/found no title/);
  });
});
