import { describe, expect, it } from 'vitest';
import { ADVICE_FILE, adviceOf, componentAt, piecesOf, storyOf } from './advice.ts';
import { advicePlugin } from './plugin.ts';

const page = [
  '# Menu',
  'A list of actions.',
  "`import Menu from 'x';`",
  '## Use it when',
  '- A row has 3 actions.\n- The space is small,\n  as in a table.',
  '## Use something else when',
  '- The user picks a value: use a Select.',
  '## Props',
  'No props.',
  '## Mistakes',
  '- A Menu with 1 action.',
  '## Example',
  '```md\n## Mistakes\n- Not advice.\n```',
].join('\n\n');

const names = ['Button', 'Menu', 'Select', 'TaskCard'];

const entry = (id: string, importPath: string, type = 'story') => ({ id, importPath, type });

describe('adviceOf', () => {
  it('reads the description and each section of advice, and no other section', () => {
    expect(adviceOf(page)).toEqual({
      description: 'A list of actions.',
      sections: [
        {
          title: 'Use it when',
          items: ['A row has 3 actions.', 'The space is small,\n  as in a table.'],
        },
        { title: 'Use something else when', items: ['The user picks a value: use a Select.'] },
        { title: 'Mistakes', items: ['A Menu with 1 action.'] },
      ],
    });
  });
});

describe('piecesOf', () => {
  it('finds a component by its name, also in the plural', () => {
    expect(piecesOf('Use TaskCards or a Select.', names)).toEqual([
      { kind: 'text', text: 'Use ' },
      { kind: 'part', text: 'TaskCards', name: 'TaskCard' },
      { kind: 'text', text: ' or a ' },
      { kind: 'part', text: 'Select', name: 'Select' },
      { kind: 'text', text: '.' },
    ]);
  });

  it('finds no component in code, in an example text or in a longer word', () => {
    expect(piecesOf('Set `Menu`, not "Select all" or Selected.', names)).toEqual([
      { kind: 'text', text: 'Set ' },
      { kind: 'code', text: 'Menu' },
      { kind: 'text', text: ', not "Select all" or Selected.' },
    ]);
  });

  it('gives no piece for an empty text', () => {
    expect(piecesOf('', names)).toEqual([]);
  });
});

describe('storyOf and componentAt', () => {
  const entries = [
    entry('menu--docs', './src/components/Menu/example/Menu.mdx', 'docs'),
    entry('menu--default', './src/components/Menu/Menu.stories.ts'),
    entry('menu-example--example', './src/components/Menu/example/MenuExample.stories.ts'),
    entry('select--default', './src/components/Select/stories/Select.stories.ts'),
    entry('guide--page', './src/guide/kit/Kit.stories.ts'),
  ];

  it('gives the example of a component, or else its first story', () => {
    expect(storyOf('Menu', entries)).toBe('menu-example--example');
    expect(storyOf('Select', entries)).toBe('select--default');
    expect(storyOf('Button', entries)).toBeUndefined();
    expect(storyOf('Button', [])).toBeUndefined();
  });

  it('reads the component of a story from its file', () => {
    expect(componentAt('./src/components/Menu/stories/Cases.stories.ts')).toBe('Menu');
    expect(componentAt('./src/guide/kit/Kit.stories.ts')).toBeUndefined();
  });
});

describe('advicePlugin', () => {
  const files = new Map([
    ['Menu.md', page],
    ['index.md', '# Start'],
    ['theme.json', '{}'],
    ['patterns/filter.md', '# Filter'],
  ]);
  const known = { Menu: adviceOf(page) };

  it('writes the advice of each component in the static build', () => {
    const written: { fileName: string; source: string }[] = [];
    advicePlugin(() => files).generateBundle.call({ emitFile: (file) => written.push(file) });
    expect(written.map(({ fileName }) => fileName)).toEqual([ADVICE_FILE]);
    expect(JSON.parse(written[0]?.source ?? '')).toEqual(known);
  });

  it('reads the source again for each request in dev, and leaves each other address alone', () => {
    let current: ReadonlyMap<string, string> = files;
    let answer: ((url: string) => string | undefined) | undefined;
    advicePlugin(() => current).configureServer({
      middlewares: {
        use: (handle) => {
          answer = (url) => {
            let body: string | undefined;
            handle(
              { url },
              { setHeader: () => undefined, end: (text) => void (body = text) },
              () => undefined,
            );
            return body;
          };
        },
      },
    });
    expect(JSON.parse(answer?.(`/${ADVICE_FILE}?t=1`) ?? '')).toEqual(known);
    current = new Map([['Menu.md', page.replace('A list of actions.', 'New words.')]]);
    expect(answer?.(`/${ADVICE_FILE}`)).toContain('New words.');
    expect(answer?.('/iframe.html')).toBeUndefined();
  });
});
