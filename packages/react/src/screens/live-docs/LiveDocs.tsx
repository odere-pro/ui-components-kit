import DocumentPage from './DocumentPage.tsx';
import HomePage from './HomePage.tsx';
import type { DocumentName } from './documents.ts';

type Props = { document?: DocumentName };

export default function LiveDocs({ document }: Props) {
  return document === undefined ? <HomePage /> : <DocumentPage name={document} />;
}
