import {
  boolean,
  defineContract,
  fits,
  listOf,
  optional,
  shape,
  string,
  type PropsOf,
} from '../schema.ts';
import { elementIdProblems, emptyText } from '../problems.ts';

const textFields = {
  copy: shape({ label: string(), done: string(), error: string(), errorLabel: string() }),
  externalHint: string(),
  table: string(),
  footnotes: string(),
  footnote: string(),
  back: string(),
  done: string(),
  open: string(),
} as const;

const texts = {
  copy: { label: 'Copy', done: 'Copied', error: 'Select the text', errorLabel: 'Error' },
  externalHint: '(opens in a new tab)',
  table: 'Table',
  footnotes: 'Footnotes',
  footnote: 'Footnote',
  back: 'Back to the text',
  done: 'Done:',
  open: 'Open:',
};

const elements = `# The order guide

A paragraph with **strong text**, *emphasis*, ~~deleted text~~ and \`code\`.
It has a [link to a part](#lists) and a [link to a site](https://example.org/).

## Lists

- First item
- Second item
  1. A step
  2. The next step

The tasks of the day:

- [x] A closed task
- [ ] An open task

## Tables and code

| Command | What it does | Time (s) |
|---|---|--:|
| \`make check\` | Runs **each** check | 40 |
| [\`make docs\`](#lists) | Checks the documents | 3 |

\`\`\`bash
make check
\`\`\`

## Quotes

> A quote has a line at its start.

> [!WARNING]
> A callout has a line, an icon and a word.

### A fact

This fact has a source[^1].

---

The last paragraph.

[^1]: The source of the fact.
`;

export const markdown = defineContract({
  name: 'Markdown',
  group: 'component',
  props: {
    text: optional(string()),
    texts: shape(textFields),
    part: optional(string()),
    omitTitle: optional(boolean()),
    idPrefix: optional(string()),
    figureHosts: optional(listOf(string())),
  },
  fixtures: {
    default: { text: 'One paragraph with a [link](#next) and `code`.', texts },
    elements: { text: elements, texts, idPrefix: 'elements-' },
    omitTitle: { text: '# Guide\n\nThe page shows the title.', texts, omitTitle: true },
    inPart: { text: '## Install\n\nRun it.\n\n## Use\n\nUse it.', texts, part: '1' },
  },
});

export type MarkdownProps = PropsOf<typeof markdown>;
export type MarkdownTexts = MarkdownProps['texts'];

export const markdownProblems = (props: Omit<MarkdownProps, 'text'>): string[] => {
  const problems = fits(textFields, props.texts, 'texts');
  if (problems.length > 0) return problems;
  const { copy, ...words } = props.texts;
  problems.push(
    ...emptyText(copy, ['label', 'done', 'error', 'errorLabel'], 'texts.copy.'),
    ...emptyText(
      words,
      ['externalHint', 'table', 'footnotes', 'footnote', 'back', 'done', 'open'],
      'texts.',
    ),
    ...emptyText(props, ['part']),
  );
  if (props.idPrefix !== undefined && props.idPrefix !== '')
    problems.push(...elementIdProblems('idPrefix', props.idPrefix));
  return problems;
};
