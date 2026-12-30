import '@odere-pro/ui-components-kit-css/theme.css';
import './markdown-mapping.css';
import { markdown } from '@odere-pro/ui-components-kit-core';
import { parseMarkdown, type AddressUse } from '@odere-pro/ui-components-kit-markdown';
import { Fragment } from 'react';
import Button from '../../components/Button/Button.tsx';
import CopyButton from '../../components/CopyButton/CopyButton.tsx';
import Kicker from '../../components/Kicker/Kicker.tsx';
import Markdown from '../../components/Markdown/Markdown.tsx';
import Toc from '../../components/Toc/Toc.tsx';
import { assetPath } from '../../test/markdown/asset-path.ts';
import orderPath from '../../test/markdown/order-path.svg?url&no-inline';
import { mapping, titleOf, type Mapped, type MappedPart } from './mapping.ts';

type Props = { part: MappedPart };

const { texts } = markdown.fixtures.default;

const resolve = (address: string, use: AddressUse) =>
  use === 'figure' ? assetPath(orderPath) : address;

const entryOf = (part: MappedPart): Mapped => {
  const found: Mapped | undefined = mapping.find((each) => each.part === part);
  if (found === undefined) throw new Error(`the mapping has no part ${part}`);
  return found;
};

export default function MarkdownMapping({ part }: Props) {
  const entry = entryOf(part);
  const elements = entry.elements ?? [];
  const tree = parseMarkdown(entry.source, { resolve });
  return (
    <main className="markdown-mapping">
      <header>
        <Kicker text="Component mapping" />
        <h1>{titleOf(entry)}</h1>
        <p>{entry.note}</p>
        {elements.length > 0 && (
          <p>
            {elements.length > 1 ? 'Native elements: ' : 'Native element: '}
            {elements.map((name, i) => (
              <Fragment key={name}>
                {i > 0 && ', '}
                <code>{name}</code>
              </Fragment>
            ))}
          </p>
        )}
      </header>
      <div data-pair="">
        <div data-source="">
          <Kicker text="Markdown" />
          <CopyButton {...texts.copy} description="Markdown">
            <pre>
              <code>{entry.source}</code>
            </pre>
          </CopyButton>
        </div>
        <div data-result="">
          <Kicker text={entry.by ?? part} />
          {entry.toc === true && <Toc part="1" label="On this page" items={tree.sections} />}
          <Markdown
            tree={tree}
            texts={{ ...texts, table: part }}
            part="1"
            slotContent={(name) => name === 'orders' && <Button label="Show the orders" />}
          />
        </div>
      </div>
    </main>
  );
}
