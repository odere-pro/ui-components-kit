import { docLayout } from '@odere-pro/ui-components-kit-core';
import DocLayout from '../DocLayout.tsx';
import DocParts from './DocParts.tsx';

export default function DocWithParts() {
  return (
    <DocLayout {...docLayout.fixtures.default}>
      <DocParts paragraphs={['Text.']} />
    </DocLayout>
  );
}
