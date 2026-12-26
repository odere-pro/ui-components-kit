import { markdown } from '@odere-pro/ui-components-kit-core';
import Frame from '@odere-pro/ui-components-kit-react/Frame';
import Markdown from '@odere-pro/ui-components-kit-react/Markdown';
import { Suspense, use, useEffect } from 'react';
import type { PageProps } from '../site.tsx';

const { texts } = markdown.fixtures.default;
const text = '# Guide\n\n## Start\n\nA text.\n\n## Start\n\nMore.\n';

function Later({ others }: Pick<PageProps, 'others'>) {
  if (others) use(others);
  useEffect(() => {
    document.documentElement.dataset.later = '';
  }, []);
  return <Markdown text={text} texts={texts} />;
}

export default function Texts({ others }: PageProps) {
  return (
    <Frame leftLabel="Pages">
      <Markdown text={text} texts={texts} />
      <Suspense fallback={<p>Wait.</p>}>
        <Later others={others} />
      </Suspense>
    </Frame>
  );
}
