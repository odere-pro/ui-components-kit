import { typeRoles, type TypeRole } from '../../kit/tokens.ts';

type Use = { example: string; when: string; from: string; name?: string };

const uses: Record<string, Use> = {
  display: {
    example: 'Agent runs',
    when: 'The title of an app screen on a desktop, 1 time on the page.',
    from: 'PageTitle',
  },
  title: {
    example: 'Agent runs',
    when: 'The same title on a phone. The PageTitle changes to it by itself.',
    from: 'PageTitle',
  },
  h1: {
    example: 'Run your first agent',
    when: 'The title of a text: a guide, a report or a settings page. On a phone the DocLayout gives it the size of H2.',
    from: 'DocLayout, Part',
  },
  h2: { example: 'Start a run', when: 'The heading of a topic.', from: 'Section' },
  h3: {
    example: 'Write the task',
    when: 'A heading inside a topic, and the title of a dialog.',
    from: 'Section with level 3, Dialog',
  },
  h4: {
    example: 'Count only the open orders',
    when: 'The title of a card. H5 and H6 look the same, so do not go deeper than H4.',
    from: 'Card',
  },
  lead: {
    example: 'Write 1 task, then watch the agent.',
    when: 'The first sentence under a title. It says what the page is about. On a phone it has the size of Body.',
    from: 'Lead, Part, PageTitle',
  },
  body: {
    example: 'Say what must be true at the end, not how to do it.',
    when: 'All text that people read. If you are not sure, take this one.',
    from: 'Each layout',
  },
  figure: {
    name: 'Large number',
    example: '2,140',
    when: 'The 1 number of a tile that the user must see first.',
    from: 'StatTiles',
  },
  button: { example: 'Apply', when: 'The words on a button.', from: 'Button' },
  small: {
    example: 'Step 3 of 5, at 14:02',
    when: 'A caption, the help of a field, a time. Never a full paragraph.',
    from: 'Figure, Field, Badge',
  },
  label: {
    example: 'Sessions',
    when: 'The name above a group, a column or a field. This is the only text in capitals.',
    from: 'Kicker, Table, Field',
  },
  code: {
    example: "const name = 'start.md'",
    when: 'Code, a command and the name of a file.',
    from: 'Markdown, ChangePreview',
  },
};

const order = Object.keys(uses);

export type Role = TypeRole & Use & { id: string };

const idOf = ({ token }: TypeRole): string => token.replace(/^type\./, '');

const unknown = typeRoles.map(idOf).filter((id) => !order.includes(id));
if (unknown.length > 0) throw new Error(`03 Fonts has no text for the role ${unknown.join(', ')}`);

export const roles: readonly Role[] = order.map((id) => {
  const role = typeRoles.find((each) => idOf(each) === id);
  const use = uses[id];
  if (role === undefined || use === undefined) throw new Error(`There is no type role "${id}"`);
  return { ...role, ...use, id };
});

export const groups = [
  { title: 'Titles and headings', ids: ['display', 'title', 'h1', 'h2', 'h3', 'h4'] },
  { title: 'Text', ids: ['lead', 'body', 'small'] },
  { title: 'Text with 1 special job', ids: ['figure', 'button', 'label', 'code'] },
].map(({ title, ids }) => ({ title, list: roles.filter(({ id }) => ids.includes(id)) }));
