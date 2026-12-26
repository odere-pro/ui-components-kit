import '@odere-pro/ui-components-kit-css/theme.css';
import './markdown-examples.css';
import { markdown } from '@odere-pro/ui-components-kit-core';
import Markdown from '../../components/Markdown/Markdown.tsx';
import readme from './readme.md?raw';

const { texts } = markdown.fixtures.default;

export default function MarkdownReadme() {
  return (
    <main className="markdown-readme">
      <Markdown text={readme} texts={texts} />
    </main>
  );
}
