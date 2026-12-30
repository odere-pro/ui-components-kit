import type { MarkdownNode } from '@odere-pro/ui-components-kit-markdown';

export type Mapped = {
  part: string;
  form: string;
  nodes: readonly MarkdownNode['type'][];
  note: string;
  source: string;
  draws: readonly string[];
  by?: string;
  elements?: readonly string[];
  toc?: boolean;
};

export const titleOf = ({ part, form, by }: Mapped): string =>
  by !== undefined || form === part ? form : `${form} (${part})`;

const code = (language: string, ...lines: string[]): string =>
  ['```' + language, ...lines, '```'].join('\n');

export const mapping = [
  {
    part: 'Callout',
    form: 'Callout',
    nodes: ['callout'],
    note: 'The word in the brackets gives the icon and the label.',
    source:
      '> [!NOTE]\n> The door has 2 locks.\n\n> [!WARNING] The alarm is on\n> Turn it off in 30 s.',
    draws: ['div.ui-callout[role="note"]'],
  },
  {
    part: 'CopyButton',
    form: 'Code block',
    nodes: ['codeBlock'],
    note: 'Each code block has a button that copies its text.',
    source: code('bash', 'make start SERVICE=orders', 'make check'),
    draws: ['div.ui-copy-button > pre'],
  },
  {
    part: 'DataTable',
    form: 'CSV block',
    nodes: ['dataTable'],
    note: 'A code block with the language csv shows as a table.',
    source: code('csv', 'Store,Orders,State', 'North,12,Open', 'South,7,Closed'),
    draws: ['div.ui-table > table'],
  },
  {
    part: 'InlineDiff',
    form: 'Diff block',
    nodes: ['diff'],
    note: 'A code block with the language diff has the lines of an InlineDiff, with no Accept and no Reject.',
    source: code(
      'diff',
      ' export const count = (orders: Order[]) =>',
      '-  orders.length;',
      '+  orders.filter(isOpen).length;',
    ),
    draws: ['div.ui-inline-diff > [data-ui-hunk] > ol > li[data-change="added"]'],
  },
  {
    part: 'Divider',
    form: 'Divider',
    nodes: ['divider'],
    note: '3 lines, stars or underscores on their own line start a new topic.',
    source: 'The store opens at 8:00.\n\n---\n\nThe report starts at 18:00.',
    draws: ['hr.ui-divider'],
  },
  {
    part: 'Footnote',
    form: 'Footnote',
    nodes: ['noteRef'],
    by: 'Link in sup, and List',
    elements: ['sup'],
    note: 'The number is a Link to the footnote. The footnotes are a List at the end, and each one has a Link back.',
    source: 'The store opens at 8:00.[^sunday]\n\n[^sunday]: On Sunday, it opens at 10:00.',
    draws: ['p > sup > a.ui-link', '[role="group"] > ol.ui-list > li[id] a.ui-link'],
  },
  {
    part: 'Heading',
    form: 'Heading',
    nodes: ['heading'],
    by: 'Native elements',
    elements: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'],
    note: 'Each level has its element. Levels 4, 5 and 6 have 1 look.',
    source:
      '# The store\n\n## Opening times\n\n### In summer\n\n#### On Sunday\n\n##### In July\n\n###### On 4 July',
    draws: ['h1[id]', 'h2', 'h3[id]', 'h4[id]', 'h5[id]', 'h6[id]'],
  },
  {
    part: 'Section',
    form: 'Heading of level 2',
    nodes: ['heading'],
    note: 'A heading of level 2 starts a Section. It holds the text up to the next one.',
    source:
      '## Open the store\n\nOpen the door at 8:00.\n\n### Before you open\n\nCount the money.\n\n## Close the store\n\nClose the door at 18:00.',
    draws: ['section.ui-section[data-section] > h2'],
  },
  {
    part: 'NotShown',
    form: 'HTML tag, comment and front matter',
    nodes: ['anchor'],
    by: 'The text only',
    elements: [],
    note: 'Front matter, a comment and a tag do not show. The text in a tag shows as text. A tag with an id is a place that a link can go to.',
    source:
      '---\nstate: draft\n---\n\n<!-- Check the times on Monday. -->\n\n<a id="times"></a>\n\nThe store is <b>open</b> from 8:00.',
    draws: ['span[id="times"]:empty', 'p'],
  },
  {
    part: 'Link',
    form: 'Link',
    nodes: ['link'],
    note: 'A link to another site has its icon and the text for a new tab.',
    source:
      'Read the [list of orders](/orders). The [rules of the city](https://example.org/) tell the times.',
    draws: ['p > a.ui-link'],
  },
  {
    part: 'List',
    form: 'List',
    nodes: ['list', 'plain'],
    note: 'A list has bullets or numbers. It can hold a second list, and the first number can be 4.',
    source:
      '- Count the money\n- Open the store\n  1. Turn on the lights\n  2. Open the door\n\n4. Write the report\n5. Close the door',
    draws: ['ul.ui-list > li > ol.ui-list', 'ol.ui-list[start="4"] > li'],
  },
  {
    part: 'Figure',
    form: 'Picture',
    nodes: ['figure'],
    note: 'A picture alone in its paragraph is a Figure. The title of the picture is the caption.',
    source: '![The path of 1 order](order-path.svg "The path of 1 order.")',
    draws: ['figure.ui-figure > figcaption'],
  },
  {
    part: 'InlineFigure',
    form: 'Picture in a line',
    nodes: ['inlineFigure'],
    by: 'Native element',
    elements: ['img'],
    note: 'A picture between words stays in its line. It has no frame and no caption.',
    source: 'An order goes this way: ![shop, order service, store](order-path.svg) in 1 day.',
    draws: ['p > img[alt="shop, order service, store"]'],
  },
  {
    part: 'Quote',
    form: 'Quote',
    nodes: ['quote'],
    note: 'A quote has a line at its start. It can hold more than 1 paragraph.',
    source: '> Count only the open orders.\n>\n> Leave out the late ones.',
    draws: ['blockquote.ui-quote > p + p'],
  },
  {
    part: 'Slot',
    form: 'Slot',
    nodes: ['slot'],
    by: 'The part that the page gives',
    elements: [],
    note: 'A comment with the word slot and a name is the place of a part of the page. Here, the page gives a Button.',
    source: 'The store has 12 open orders.\n\n<!-- slot: orders -->\n\nThe report starts at 18:00.',
    draws: ['p + [data-part="slot"] > .ui-button'],
  },
  {
    part: 'Table',
    form: 'Table',
    nodes: ['table'],
    note: 'A column with right alignment holds numbers. The heading above names the table for a screen reader.',
    source:
      '| Store | State | Orders |\n|---|---|--:|\n| [North](/north) | **Open** | 12 |\n| South | `closed` | 7 |',
    draws: ['div.ui-table > table'],
  },
  {
    part: 'Toc',
    form: 'Table of contents',
    nodes: [],
    note: 'The page adds the Toc. The list of the Sections of the text is its items.',
    source: '## Open the store\n\nOpen the door.\n\n## Close the store\n\nClose the door.',
    draws: ['nav.ui-toc a.ui-link'],
    toc: true,
  },
  {
    part: 'Checkbox',
    form: 'Task',
    nodes: ['list'],
    note: 'A task has the look of a Checkbox. It is not a control, because a reader cannot change the file.',
    source: '- [x] Count the money\n- [ ] Open the door\n- [ ] Turn on the lights',
    draws: ['li[data-task="done"] > span[aria-hidden]'],
  },
  {
    part: 'Text',
    form: 'Text',
    nodes: ['paragraph', 'strong', 'emphasis', 'deleted', 'code', 'break', 'text'],
    by: 'Native elements',
    elements: ['p', 'strong', 'em', 'del', 'code', 'br'],
    note: 'A paragraph can hold strong text, emphasis, deleted text, code and a line break.',
    source:
      'The store is **open** and *quiet*. The ~~old~~ new list is in `orders.csv`.\\\nThis is a new line.\n\nThis is a new paragraph.',
    draws: ['p > strong', 'p > em', 'p > del', 'p > code', 'p > br', 'p + p'],
  },
] as const satisfies readonly Mapped[];

export type MappedPart = (typeof mapping)[number]['part'];
