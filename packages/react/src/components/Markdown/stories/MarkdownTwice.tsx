import { markdown } from '@odere-pro/ui-components-kit-core';
import { PageTexts } from '../../../markdown/PageTexts.tsx';
import Markdown from '../Markdown.tsx';

type Props = { withParts?: boolean };

const { texts } = markdown.fixtures.default;
const steps = (store: string) => `# Open the ${store} store

Read [the steps](#steps) and [the key](#key). They come from the owner[^1].

## Steps

Open the door. <a id="key"></a>The key is at the desk.

[^1]: The owner of the ${store} store.
`;

export default function MarkdownTwice({ withParts = false }: Props) {
  const part = (number: string) => (withParts ? { part: number } : {});
  return (
    <main>
      <PageTexts>
        <Markdown text={steps('north')} texts={texts} {...part('1')} />
        <Markdown text={steps('south')} texts={texts} {...part('2')} />
      </PageTexts>
    </main>
  );
}
