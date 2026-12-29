import { markdown } from '@odere-pro/ui-components-kit-core';
import { parseMarkdown } from '@odere-pro/ui-components-kit-markdown';
import AppNav from '../../components/AppNav/AppNav.tsx';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs.tsx';
import Markdown from '../../components/Markdown/Markdown.tsx';
import Toc from '../../components/Toc/Toc.tsx';
import DocsSite from './DocsSite.tsx';
import { documentLinks, documentOf, homeHref, type DocumentName } from './documents.ts';

type Props = { name: DocumentName };

const texts = { ...markdown.fixtures.default.texts, headingLink: 'Link to {heading}' };

export default function DocumentPage({ name }: Props) {
  const { label, text } = documentOf(name);
  const tree = parseMarkdown(text);
  return (
    <DocsSite
      isHome={false}
      nav={<AppNav label="Documents" menuLabel="List of documents" items={documentLinks(name)} />}
      outline={<Toc part="1" label={`Sections of ${label}`} items={tree.sections} />}
    >
      <Breadcrumbs
        label="Path"
        items={[{ label: 'Store orders docs', href: homeHref }, { label }]}
      />
      <Markdown id="document" tree={tree} texts={texts} part="1" />
    </DocsSite>
  );
}
