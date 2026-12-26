import './markdown/file.css';
import { markdown } from '@odere-pro/ui-components-kit-core';
import { parseMarkdown, type AddressUse } from '@odere-pro/ui-components-kit-markdown';
import CopyButton from '../components/CopyButton/CopyButton.tsx';
import DocLayout from '../components/DocLayout/DocLayout.tsx';
import Kicker from '../components/Kicker/Kicker.tsx';
import Link from '../components/Link/Link.tsx';
import Markdown from '../components/Markdown/Markdown.tsx';
import Table from '../components/Table/Table.tsx';
import Toc from '../components/Toc/Toc.tsx';
import { assetPath } from './markdown/asset-path.ts';
import { foundIn } from './markdown/found.ts';
import complex from './markdown/complex.md?raw';
import medium from './markdown/medium.md?raw';
import orderPath from './markdown/order-path.svg?url&no-inline';
import simple from './markdown/simple.md?raw';

type Props = { file: 'simple' | 'medium' | 'complex' };

const files = { simple, medium, complex };
const { texts } = markdown.fixtures.default;
const storyOf = (name: string) => `?id=components-markdown-files--${name}&viewMode=story`;
const resolve = (address: string, use: AddressUse) =>
  use === 'figure' ? assetPath(orderPath) : storyOf(address.replace('.md', ''));

export default function MarkdownFile({ file }: Props) {
  const text = files[file];
  const tree = parseMarkdown(text, { resolve });
  const kicker = /^kicker: (.+)$/m.exec(tree.frontMatter)?.[1];
  const toc = <Toc part="1" label="On this page" items={tree.sections} />;
  const left = (
    <div className="markdown-file-links">
      <Link href={storyOf('simple')} label="Notes of the week" current={file === 'simple'} />
      <Link href={storyOf('medium')} label="Runbook" current={file === 'medium'} />
      <Link href={storyOf('complex')} label="Design record" current={file === 'complex'} />
    </div>
  );
  return (
    <>
      <div className="markdown-file-steps">
        <div>
          <Kicker text={`1. The file ${file}.md`} />
          <CopyButton {...texts.copy} description={`${file}.md`}>
            <pre tabIndex={0}>
              <code>{text}</code>
            </pre>
          </CopyButton>
        </div>
        <div>
          <Kicker text="2. What the parser found" />
          <Table
            caption="Each part of the file and what draws it"
            head={['Part', 'Drawn by', 'Count']}
            rows={foundIn(tree)}
            numeric={[2]}
          />
        </div>
      </div>
      <div className="markdown-file-page">
        <Kicker text="3. The page" />
      </div>
      <DocLayout
        title={tree.title}
        leftLabel="Files"
        rightLabel="On this page"
        {...(kicker === undefined ? {} : { kicker })}
        {...(tree.sections.length > 0 ? { right: toc } : {})}
        left={left}
      >
        <Markdown tree={tree} texts={texts} part="1" omitTitle />
      </DocLayout>
    </>
  );
}
