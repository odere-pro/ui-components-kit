import '@odere-pro/ui-components-kit-css/components/part.css';
import './by-hand.css';
import { markdown } from '@odere-pro/ui-components-kit-core';
import { parseMarkdown } from '@odere-pro/ui-components-kit-markdown';
import Callout from '../../Callout/Callout.tsx';
import CopyButton from '../../CopyButton/CopyButton.tsx';
import DocLayout from '../../DocLayout/DocLayout.tsx';
import Link from '../../Link/Link.tsx';
import List from '../../List/List.tsx';
import Markdown from '../Markdown.tsx';
import PartNav from '../../PartNav/PartNav.tsx';
import Section from '../../Section/Section.tsx';
import Table from '../../Table/Table.tsx';
import Toc from '../../Toc/Toc.tsx';

type Props = { byHand: boolean };

const { texts } = markdown.fixtures.default;
const text = `# The page

First paragraph of the text with a [link](#third).

Second paragraph.

## First

Paragraph one.

Paragraph two.

- Item one
- Item two

| A | B |
|---|---|
| 1 | 2 |

> [!NOTE]
> A callout.

\`\`\`bash
make check
\`\`\`

Paragraph three.

## Second

Text.

### Inner

Inner text.

## Third

Text with a [link](#first) and [inner](#inner).

Last paragraph [end](/end).
${'\n\nMore text.'.repeat(30)}
`;
const tree = parseMarkdown(text);

export default function MarkdownAsPage({ byHand }: Props) {
  return (
    <DocLayout
      title="The page"
      leftLabel="Guide"
      rightLabel="Outline"
      left={
        <div>
          <PartNav label="Parts" parts={[{ number: '1', id: 'p1', label: 'One' }]} />
        </div>
      }
      right={<Toc part="1" label="On this page" items={tree.sections} />}
    >
      {!byHand ? (
        <Markdown id="p1" tree={tree} texts={texts} part="1" omitTitle />
      ) : (
        <section className="ui-part page-by-hand" id="p1" tabIndex={-1} data-part="1">
          <p>
            First paragraph of the text with a <Link href="#third" label="link" />.
          </p>
          <p>Second paragraph.</p>
          <Section id="first" title="First">
            <p>Paragraph one.</p>
            <p>Paragraph two.</p>
            <List items={[{ text: 'Item one' }, { text: 'Item two' }]} />
            <Table caption="First" captionHidden head={['A', 'B']} rows={[['1', '2']]} />
            <Callout label="Note">
              <p>A callout.</p>
            </Callout>
            <CopyButton {...texts.copy} description="First">
              <pre>
                <code>make check</code>
              </pre>
            </CopyButton>
            <p>Paragraph three.</p>
          </Section>
          <Section id="second" title="Second">
            <p>Text.</p>
            <h3 id="inner">Inner</h3>
            <p>Inner text.</p>
          </Section>
          <Section id="third" title="Third">
            <p>
              Text with a <Link href="#first" label="link" />
              {' and '}
              <Link href="#inner" label="inner" />.
            </p>
            <p>
              Last paragraph <Link href="/end" label="end" />.
            </p>
            {Array.from({ length: 30 }, (_, i) => (
              <p key={i}>More text.</p>
            ))}
          </Section>
        </section>
      )}
    </DocLayout>
  );
}
