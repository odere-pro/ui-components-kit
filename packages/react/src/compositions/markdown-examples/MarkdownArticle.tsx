import '@odere-pro/ui-components-kit-css/theme.css';
import { markdown } from '@odere-pro/ui-components-kit-core';
import { parseMarkdown } from '@odere-pro/ui-components-kit-markdown';
import DocLayout from '../../components/DocLayout/DocLayout.tsx';
import Markdown from '../../components/Markdown/Markdown.tsx';
import PartNav from '../../components/PartNav/PartNav.tsx';
import Toc from '../../components/Toc/Toc.tsx';
import article from './article.md?raw';

const { texts } = markdown.fixtures.default;
const tree = parseMarkdown(article);
const kicker = /^kicker: (.+)$/m.exec(tree.frontMatter)?.[1];

export default function MarkdownArticle() {
  return (
    <DocLayout
      title={tree.title}
      {...(kicker === undefined ? {} : { kicker })}
      leftLabel="Handbook"
      rightLabel="On this page"
      left={<PartNav label="Parts" parts={[{ number: '1', id: 'article', label: tree.title }]} />}
      right={<Toc part="1" label="On this page" items={tree.sections} />}
    >
      <Markdown id="article" tree={tree} texts={texts} part="1" omitTitle />
    </DocLayout>
  );
}
